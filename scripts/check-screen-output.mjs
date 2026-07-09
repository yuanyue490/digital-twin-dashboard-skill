import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const args = parseArgs(process.argv.slice(2));

if (!args.plan && !args.html) {
  console.error("Usage: node tools/check-screen-output.mjs --plan outputs/example/screen-plan.json [--html outputs/example/index.html]");
  process.exit(2);
}

const results = [];

if (args.plan) {
  results.push(checkScreenPlan(args.plan));
}

if (args.html) {
  results.push(await checkHtml(args.html));
}

const flattened = results.flat();
const errors = flattened.filter((item) => item.level === "error");
const warnings = flattened.filter((item) => item.level === "warning");

for (const item of flattened) {
  const prefix = item.level === "error" ? "ERROR" : item.level === "warning" ? "WARN" : "OK";
  console.log(`${prefix}: ${item.message}`);
}

console.log(`\nSummary: ${errors.length} error(s), ${warnings.length} warning(s), ${flattened.length} check(s).`);

process.exit(errors.length > 0 ? 1 : 0);

function parseArgs(rawArgs) {
  const parsed = {};

  for (let index = 0; index < rawArgs.length; index += 1) {
    const arg = rawArgs[index];

    if (arg === "--plan") {
      parsed.plan = rawArgs[index + 1];
      index += 1;
    } else if (arg === "--html") {
      parsed.html = rawArgs[index + 1];
      index += 1;
    }
  }

  return parsed;
}

function checkScreenPlan(planPath) {
  const absolutePath = path.resolve(planPath);
  const checks = [];

  if (!fs.existsSync(absolutePath)) {
    return [{ level: "error", message: `Screen Plan not found: ${absolutePath}` }];
  }

  let plan;
  try {
    plan = JSON.parse(fs.readFileSync(absolutePath, "utf8"));
  } catch (error) {
    return [{ level: "error", message: `Screen Plan is not valid JSON: ${error.message}` }];
  }

  requirePath(checks, plan, "designSystem.name", "Screen Plan includes design system name.");
  requirePath(checks, plan, "page.title", "Screen Plan includes page title.");
  requirePath(checks, plan, "page.canvas.width", "Screen Plan includes canvas width.");
  requirePath(checks, plan, "page.canvas.height", "Screen Plan includes canvas height.");
  requirePath(checks, plan, "layout.pattern", "Screen Plan includes selected layout pattern.");
  requireArray(checks, plan.modules, "Screen Plan includes module list.");
  requireArray(checks, plan.requiredDesignFingerprints, "Screen Plan lists required design fingerprints.");
  requirePath(checks, plan, "generationGate.status", "Screen Plan records generation gate status.");
  requireArray(checks, plan.qualityFocus, "Screen Plan records quality focus.");

  const regions = plan.regions && typeof plan.regions === "object" ? Object.values(plan.regions) : [];
  if (regions.length === 0) {
    checks.push({ level: "error", message: "Screen Plan has no regions." });
  } else {
    checks.push({ level: "ok", message: "Screen Plan includes region definitions." });
  }

  const hasSceneRegion = regions.some((region) => {
    const role = String(region.role || "").toLowerCase();
    const sceneSource = String(region.sceneSource || "").toLowerCase();
    const components = Array.isArray(region.components) ? region.components.join(" ").toLowerCase() : "";
    return role.includes("scene") || sceneSource || components.includes("sceneviewport");
  });

  const assetGaps = Array.isArray(plan.assetGaps) ? plan.assetGaps : [];
  if (hasSceneRegion && assetGaps.length === 0) {
    checks.push({
      level: "warning",
      message: "Screen Plan has a scene region but no assetGaps list. Confirm the scene asset is final, not a placeholder."
    });
  } else if (assetGaps.length > 0) {
    checks.push({ level: "ok", message: `Screen Plan records ${assetGaps.length} asset gap(s).` });
  } else {
    checks.push({ level: "ok", message: "Screen Plan does not require asset gap records." });
  }

  for (const [index, gap] of assetGaps.entries()) {
    if (!gap.id || !gap.reason) {
      checks.push({ level: "warning", message: `Asset gap #${index + 1} should include id and reason.` });
    }
    if (!gap.neededForFinal && !gap.currentTreatment) {
      checks.push({ level: "warning", message: `Asset gap #${index + 1} should state current treatment or final need.` });
    }
  }

  return checks;
}

function requirePath(checks, object, dottedPath, okMessage) {
  const value = dottedPath.split(".").reduce((current, key) => current?.[key], object);

  if (value === undefined || value === null || value === "") {
    checks.push({ level: "error", message: `Missing required Screen Plan field: ${dottedPath}` });
  } else {
    checks.push({ level: "ok", message: okMessage });
  }
}

function requireArray(checks, value, okMessage) {
  if (!Array.isArray(value) || value.length === 0) {
    checks.push({ level: "error", message: okMessage.replace("includes", "is missing") });
  } else {
    checks.push({ level: "ok", message: okMessage });
  }
}

async function checkHtml(htmlPath) {
  const absolutePath = path.resolve(htmlPath);

  if (!fs.existsSync(absolutePath)) {
    return [{ level: "error", message: `HTML file not found: ${absolutePath}` }];
  }

  let chromium;
  try {
    ({ chromium } = await import("playwright"));
  } catch (error) {
    return [{ level: "warning", message: `Playwright is unavailable, skipped browser checks: ${error.message}` }];
  }

  let browser;
  try {
    try {
      browser = await chromium.launch({ channel: "msedge" });
    } catch {
      browser = await chromium.launch();
    }
    const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
    await page.goto(pathToFileURL(absolutePath).href);

    const browserChecks = await page.evaluate(() => {
      const checks = [];
      const widthOverflow = document.documentElement.scrollWidth - window.innerWidth;
      const heightOverflow = document.documentElement.scrollHeight - window.innerHeight;

      if (widthOverflow > 1 || heightOverflow > 1) {
        checks.push({
          level: "error",
          message: `Page overflows viewport by ${Math.max(0, widthOverflow)}px horizontally and ${Math.max(0, heightOverflow)}px vertically.`
        });
      } else {
        checks.push({ level: "ok", message: "Page does not overflow the 1920x1080 viewport." });
      }

      const elements = [...document.body.querySelectorAll("*")];
      const overflowingElements = elements.filter((element) => {
        const style = window.getComputedStyle(element);
        if (style.display === "none" || style.visibility === "hidden") return false;
        return element.scrollWidth - element.clientWidth > 1 || element.scrollHeight - element.clientHeight > 1;
      });

      if (overflowingElements.length > 0) {
        checks.push({
          level: "warning",
          message: `${overflowingElements.length} element(s) have internal overflow. Review text, charts and panel spacing.`
        });
      } else {
        checks.push({ level: "ok", message: "No internal element overflow detected." });
      }

      const textElements = elements.filter((element) => {
        const text = element.textContent?.trim();
        if (!text || text.length < 2) return false;
        const rect = element.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0;
      });

      const clippedText = textElements.filter((element) => {
        const style = window.getComputedStyle(element);
        if (!["hidden", "clip"].includes(style.overflow) && !["hidden", "clip"].includes(style.overflowX) && !["hidden", "clip"].includes(style.overflowY)) {
          return false;
        }
        return element.scrollWidth - element.clientWidth > 1 || element.scrollHeight - element.clientHeight > 1;
      });

      if (clippedText.length > 0) {
        checks.push({
          level: "warning",
          message: `${clippedText.length} text element(s) may be clipped by hidden overflow.`
        });
      } else {
        checks.push({ level: "ok", message: "No clipped text detected by basic overflow check." });
      }

      const svgElements = [...document.querySelectorAll("svg")];
      const svgWithoutViewBox = svgElements.filter((svg) => !svg.getAttribute("viewBox"));
      const zeroSizeSvgs = svgElements.filter((svg) => {
        const rect = svg.getBoundingClientRect();
        return rect.width <= 0 || rect.height <= 0;
      });

      if (svgWithoutViewBox.length > 0) {
        checks.push({
          level: "warning",
          message: `${svgWithoutViewBox.length} SVG icon(s) are missing viewBox. They may stretch or distort.`
        });
      } else {
        checks.push({ level: "ok", message: "All SVG icons include viewBox." });
      }

      if (zeroSizeSvgs.length > 0) {
        checks.push({
          level: "warning",
          message: `${zeroSizeSvgs.length} SVG icon(s) render with zero width or height.`
        });
      } else {
        checks.push({ level: "ok", message: "No zero-size SVG icons detected." });
      }

      const iconChecks = [...document.querySelectorAll("[data-icon-check]")];
      const assetIconChecks = [...document.querySelectorAll("[data-asset-icon-check]")];
      const iconProblems = [];

      for (const control of iconChecks) {
        const controlRect = control.getBoundingClientRect();
        const svg = control.querySelector("svg");

        if (!svg) {
          iconProblems.push("missing svg");
          continue;
        }

        const svgRect = svg.getBoundingClientRect();
        if (svgRect.width <= 0 || svgRect.height <= 0) {
          iconProblems.push("zero-size svg");
          continue;
        }

        const centerDeltaX = Math.abs((controlRect.left + controlRect.width / 2) - (svgRect.left + svgRect.width / 2));
        const centerDeltaY = Math.abs((controlRect.top + controlRect.height / 2) - (svgRect.top + svgRect.height / 2));
        const spills = svgRect.left < controlRect.left - 1 || svgRect.right > controlRect.right + 1 || svgRect.top < controlRect.top - 1 || svgRect.bottom > controlRect.bottom + 1;

        if (centerDeltaX > 2 || centerDeltaY > 2 || spills) {
          iconProblems.push(`misaligned icon: dx=${centerDeltaX.toFixed(1)}, dy=${centerDeltaY.toFixed(1)}, spills=${spills}`);
        }
      }

      const assetIconProblems = [];
      for (const control of assetIconChecks) {
        const rect = control.getBoundingClientRect();
        const style = window.getComputedStyle(control);
        const hasBackgroundImage = style.backgroundImage && style.backgroundImage !== "none";

        if (rect.width <= 0 || rect.height <= 0) {
          assetIconProblems.push("zero-size asset icon control");
        } else if (!hasBackgroundImage) {
          assetIconProblems.push("missing background image");
        }
      }

      if (iconChecks.length === 0 && assetIconChecks.length === 0) {
        checks.push({ level: "warning", message: "No icon-check controls found. Important icon buttons may be unverified." });
      } else if (iconProblems.length > 0 || assetIconProblems.length > 0) {
        checks.push({
          level: "warning",
          message: `${iconProblems.length + assetIconProblems.length} checked icon control(s) may be missing, off-center, or out of bounds.`
        });
      } else {
        checks.push({ level: "ok", message: `${iconChecks.length + assetIconChecks.length} checked icon control(s) are present and in bounds.` });
      }

      return checks;
    });

    return browserChecks;
  } catch (error) {
    return [{ level: "warning", message: `Browser checks skipped or failed: ${error.message}` }];
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}
