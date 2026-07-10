import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const skillRoot = path.resolve(scriptDir, "..");
const schemaPath = path.join(skillRoot, "references", "screen-plan.schema.json");
const schema = JSON.parse(fs.readFileSync(schemaPath, "utf8"));
const args = parseArgs(process.argv.slice(2));

if (args.help || (!args.plan && !args.html)) {
  console.log("Usage: node scripts/check-screen-output.mjs --plan <screen-plan.json> [--html <index.html>] [--require-browser] [--screenshot <output.png>]");
  process.exit(args.help ? 0 : 2);
}

const checks = [];
let plan = null;

if (args.plan) {
  const result = checkScreenPlan(args.plan);
  checks.push(...result.checks);
  plan = result.plan;
}

if (args.html) {
  checks.push(...await checkHtml(args.html, {
    plan,
    requireBrowser: args.requireBrowser,
    screenshot: args.screenshot
  }));
}

const errors = checks.filter((item) => item.level === "error");
const warnings = checks.filter((item) => item.level === "warning");

for (const item of checks) {
  const prefix = item.level === "error" ? "ERROR" : item.level === "warning" ? "WARN" : "OK";
  console.log(`${prefix}: ${item.message}`);
}

console.log(`\nSummary: ${errors.length} error(s), ${warnings.length} warning(s), ${checks.length} check(s).`);
process.exit(errors.length > 0 ? 1 : 0);

function parseArgs(rawArgs) {
  const parsed = {};

  for (let index = 0; index < rawArgs.length; index += 1) {
    const arg = rawArgs[index];

    if (arg === "--plan" || arg === "--html" || arg === "--screenshot") {
      const value = rawArgs[index + 1];
      if (!value || value.startsWith("--")) {
        console.error(`Missing value for ${arg}.`);
        process.exit(2);
      }
      parsed[arg.slice(2)] = value;
      index += 1;
    } else if (arg === "--require-browser") {
      parsed.requireBrowser = true;
    } else if (arg === "--help" || arg === "-h") {
      parsed.help = true;
    } else {
      console.error(`Unknown argument: ${arg}`);
      process.exit(2);
    }
  }

  return parsed;
}

function checkScreenPlan(planPath) {
  const absolutePath = path.resolve(planPath);
  const checks = [];

  if (!fs.existsSync(absolutePath)) {
    return {
      plan: null,
      checks: [{ level: "error", message: `Screen Plan not found: ${absolutePath}` }]
    };
  }

  let plan;
  try {
    plan = JSON.parse(fs.readFileSync(absolutePath, "utf8"));
  } catch (error) {
    return {
      plan: null,
      checks: [{ level: "error", message: `Screen Plan is not valid JSON: ${error.message}` }]
    };
  }

  const schemaErrors = validateSchema(plan, schema, "screenPlan");
  if (schemaErrors.length > 0) {
    checks.push(...schemaErrors.map((message) => ({ level: "error", message })));
  } else {
    checks.push({ level: "ok", message: `Screen Plan matches schema version ${plan.schemaVersion}.` });
  }

  const regions = plan.regions && typeof plan.regions === "object" ? Object.values(plan.regions) : [];
  const hasSceneRegion = regions.some((region) => {
    const serialized = JSON.stringify(region || {}).toLowerCase();
    return serialized.includes("scene") || serialized.includes("场景") || serialized.includes("地图");
  });
  const assetGaps = Array.isArray(plan.assetGaps) ? plan.assetGaps : [];
  const gateStatus = plan.generationGate?.status;

  if (gateStatus === "Pass" && assetGaps.some((gap) => gap?.neededForFinal === true)) {
    checks.push({
      level: "error",
      message: "Generation gate is Pass, but at least one asset gap is still required for final delivery."
    });
  } else if (gateStatus === "Needs revision") {
    checks.push({ level: "warning", message: "Screen Plan is explicitly marked Needs revision." });
  } else if (gateStatus === "Fail") {
    checks.push({ level: "error", message: "Screen Plan generation gate is Fail." });
  }

  if (hasSceneRegion && assetGaps.length === 0) {
    checks.push({
      level: "ok",
      message: "Screen Plan has a scene region and explicitly records no remaining asset gaps."
    });
  } else if (assetGaps.length > 0) {
    checks.push({ level: "ok", message: `Screen Plan records ${assetGaps.length} asset gap(s).` });
  }

  return { plan, checks };
}

function validateSchema(value, rule, location) {
  const errors = [];

  if (Object.hasOwn(rule, "const") && value !== rule.const) {
    errors.push(`${location} must equal ${JSON.stringify(rule.const)}.`);
    return errors;
  }

  if (rule.enum && !rule.enum.includes(value)) {
    errors.push(`${location} must be one of: ${rule.enum.join(", ")}.`);
    return errors;
  }

  if (rule.type && !matchesType(value, rule.type)) {
    errors.push(`${location} must be ${rule.type}.`);
    return errors;
  }

  if (rule.type === "object") {
    for (const requiredKey of rule.required || []) {
      if (!Object.hasOwn(value, requiredKey)) {
        errors.push(`${location}.${requiredKey} is required.`);
      }
    }

    if (rule.minProperties && Object.keys(value).length < rule.minProperties) {
      errors.push(`${location} must contain at least ${rule.minProperties} field(s).`);
    }

    for (const [key, childRule] of Object.entries(rule.properties || {})) {
      if (Object.hasOwn(value, key)) {
        errors.push(...validateSchema(value[key], childRule, `${location}.${key}`));
      }
    }
  }

  if (rule.type === "array") {
    if (rule.minItems && value.length < rule.minItems) {
      errors.push(`${location} must contain at least ${rule.minItems} item(s).`);
    }
    if (rule.items) {
      value.forEach((item, index) => {
        errors.push(...validateSchema(item, rule.items, `${location}[${index}]`));
      });
    }
  }

  if (rule.type === "string" && rule.minLength && value.length < rule.minLength) {
    errors.push(`${location} must not be empty.`);
  }

  if ((rule.type === "number" || rule.type === "integer") && rule.minimum !== undefined && value < rule.minimum) {
    errors.push(`${location} must be at least ${rule.minimum}.`);
  }

  return errors;
}

function matchesType(value, type) {
  if (type === "object") return value !== null && typeof value === "object" && !Array.isArray(value);
  if (type === "array") return Array.isArray(value);
  if (type === "integer") return Number.isInteger(value);
  if (type === "number") return typeof value === "number" && Number.isFinite(value);
  if (type === "boolean") return typeof value === "boolean";
  return typeof value === type;
}

async function checkHtml(htmlPath, options) {
  const absolutePath = path.resolve(htmlPath);

  if (!fs.existsSync(absolutePath)) {
    return [{ level: "error", message: `HTML file not found: ${absolutePath}` }];
  }

  let chromium;
  try {
    ({ chromium } = await import("playwright"));
  } catch (error) {
    return [{
      level: options.requireBrowser ? "error" : "warning",
      message: `Playwright is unavailable, skipped browser checks: ${error.message}`
    }];
  }

  const viewport = {
    width: options.plan?.page?.canvas?.width || 1920,
    height: options.plan?.page?.canvas?.height || 1080
  };
  const runtimeProblems = [];
  let browser;

  try {
    try {
      browser = await chromium.launch({ channel: "msedge" });
    } catch {
      browser = await chromium.launch();
    }

    const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
    page.on("console", (message) => {
      if (message.type() === "error") runtimeProblems.push(`console: ${message.text()}`);
    });
    page.on("pageerror", (error) => runtimeProblems.push(`pageerror: ${error.message}`));
    page.on("requestfailed", (request) => runtimeProblems.push(`requestfailed: ${request.url()}`));

    await page.goto(pathToFileURL(absolutePath).href, { waitUntil: "load" });
    await page.evaluate(() => document.fonts?.ready);

    const browserChecks = await page.evaluate(({ viewport, pageTitle }) => {
      const checks = [];
      const describe = (element) => {
        const id = element.id ? `#${element.id}` : "";
        const classes = [...element.classList].slice(0, 2).map((name) => `.${name}`).join("");
        return `${element.tagName.toLowerCase()}${id}${classes}`;
      };
      const describeWithSize = (element) => `${describe(element)}[${element.clientWidth}x${element.clientHeight}->${element.scrollWidth}x${element.scrollHeight}]`;
      const widthOverflow = document.documentElement.scrollWidth - viewport.width;
      const heightOverflow = document.documentElement.scrollHeight - viewport.height;

      if (widthOverflow > 1 || heightOverflow > 1) {
        checks.push({
          level: "error",
          message: `Page overflows ${viewport.width}x${viewport.height} by ${Math.max(0, widthOverflow)}px horizontally and ${Math.max(0, heightOverflow)}px vertically.`
        });
      } else {
        checks.push({ level: "ok", message: `Page does not overflow the ${viewport.width}x${viewport.height} viewport.` });
      }

      const elements = [...document.body.querySelectorAll("*")];
      const overflowingElements = elements.filter((element) => {
        const style = window.getComputedStyle(element);
        if (style.display === "none" || style.visibility === "hidden") return false;
        const overflows = element.scrollWidth - element.clientWidth > 3 || element.scrollHeight - element.clientHeight > 3;
        if (!overflows) return false;
        const overflowModes = [style.overflow, style.overflowX, style.overflowY];
        return overflowModes.some((value) => ["auto", "scroll"].includes(value));
      });

      if (overflowingElements.length > 0) {
        const samples = overflowingElements.slice(0, 8).map(describeWithSize).join(", ");
        checks.push({ level: "warning", message: `${overflowingElements.length} element(s) have internal overflow: ${samples}.` });
      } else {
        checks.push({ level: "ok", message: "No internal element overflow detected." });
      }

      const clippedText = elements.filter((element) => {
        const directText = [...element.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim().length >= 2);
        if (!directText) return false;
        const style = window.getComputedStyle(element);
        if (style.textOverflow === "ellipsis") return false;
        const clips = [style.overflow, style.overflowX, style.overflowY].some((value) => ["hidden", "clip"].includes(value));
        return clips && (element.scrollWidth - element.clientWidth > 3 || element.scrollHeight - element.clientHeight > 3);
      });

      if (clippedText.length > 0) {
        const samples = clippedText.slice(0, 8).map(describeWithSize).join(", ");
        checks.push({ level: "warning", message: `${clippedText.length} text element(s) may be clipped: ${samples}.` });
      } else {
        checks.push({ level: "ok", message: "No clipped text detected by the overflow check." });
      }

      const brokenImages = [...document.images].filter((image) => !image.complete || image.naturalWidth <= 0);
      if (brokenImages.length > 0) {
        checks.push({ level: "error", message: `${brokenImages.length} image(s) failed to load: ${brokenImages.slice(0, 8).map((image) => image.getAttribute("src")).join(", ")}.` });
      } else {
        checks.push({ level: "ok", message: "All HTML image assets loaded successfully." });
      }

      const svgElements = [...document.querySelectorAll("svg")].filter((svg) => !svg.querySelector("symbol"));
      const hasEffectiveViewBox = (svg) => {
        if (svg.getAttribute("viewBox")) return true;
        const use = svg.querySelector("use");
        const href = use?.getAttribute("href") || use?.getAttribute("xlink:href");
        const referenced = href?.startsWith("#") ? document.querySelector(href) : null;
        return Boolean(referenced?.getAttribute("viewBox"));
      };
      const visibleSvgs = svgElements.filter((svg) => {
        const style = window.getComputedStyle(svg);
        const rect = svg.getBoundingClientRect();
        return style.display !== "none" && style.visibility !== "hidden" && rect.width > 0 && rect.height > 0;
      });
      const svgWithoutViewBox = visibleSvgs.filter((svg) => !hasEffectiveViewBox(svg));
      const zeroSizeSvgs = svgElements.filter((svg) => {
        const style = window.getComputedStyle(svg);
        const rect = svg.getBoundingClientRect();
        const intentionallyHidden = svg.getAttribute("aria-hidden") === "true" && (svg.getAttribute("width") === "0" || svg.getAttribute("height") === "0");
        return !intentionallyHidden && style.display !== "none" && style.visibility !== "hidden" && (rect.width <= 0 || rect.height <= 0);
      });

      checks.push(svgWithoutViewBox.length > 0
        ? { level: "warning", message: `${svgWithoutViewBox.length} SVG element(s) are missing viewBox.` }
        : { level: "ok", message: "All inline SVG elements include viewBox." });
      checks.push(zeroSizeSvgs.length > 0
        ? { level: "warning", message: `${zeroSizeSvgs.length} SVG element(s) render with zero width or height.` }
        : { level: "ok", message: "No zero-size SVG elements detected." });

      const iconChecks = [...document.querySelectorAll("[data-icon-check]")];
      const assetIconChecks = [...document.querySelectorAll("[data-asset-icon-check]")];
      const iconProblems = [];

      for (const control of iconChecks) {
        const controlRect = control.getBoundingClientRect();
        const svg = control.querySelector("svg");
        if (!svg) {
          iconProblems.push(`${describe(control)} missing svg`);
          continue;
        }
        const svgRect = svg.getBoundingClientRect();
        const centerDeltaX = Math.abs((controlRect.left + controlRect.width / 2) - (svgRect.left + svgRect.width / 2));
        const centerDeltaY = Math.abs((controlRect.top + controlRect.height / 2) - (svgRect.top + svgRect.height / 2));
        const spills = svgRect.left < controlRect.left - 1 || svgRect.right > controlRect.right + 1 || svgRect.top < controlRect.top - 1 || svgRect.bottom > controlRect.bottom + 1;
        if (svgRect.width <= 0 || svgRect.height <= 0 || centerDeltaX > 2 || centerDeltaY > 2 || spills) {
          iconProblems.push(describe(control));
        }
      }

      for (const control of assetIconChecks) {
        const rect = control.getBoundingClientRect();
        const style = window.getComputedStyle(control);
        const images = [...control.querySelectorAll("img")];
        const hasLoadedImage = images.some((image) => image.complete && image.naturalWidth > 0);
        const hasBackgroundImage = style.backgroundImage && style.backgroundImage !== "none";
        if (rect.width <= 0 || rect.height <= 0 || (!hasLoadedImage && !hasBackgroundImage)) {
          iconProblems.push(describe(control));
        }
      }

      if (iconChecks.length === 0 && assetIconChecks.length === 0) {
        checks.push({ level: "warning", message: "No icon-check controls found. Important icon buttons may be unverified." });
      } else if (iconProblems.length > 0) {
        checks.push({ level: "warning", message: `${iconProblems.length} checked icon control(s) may be missing or misaligned: ${iconProblems.slice(0, 8).join(", ")}.` });
      } else {
        checks.push({ level: "ok", message: `${iconChecks.length + assetIconChecks.length} checked icon control(s) are present and in bounds.` });
      }

      if (pageTitle && !document.body.innerText.includes(pageTitle)) {
        checks.push({ level: "warning", message: `Page body does not contain the Screen Plan title: ${pageTitle}.` });
      } else if (pageTitle) {
        checks.push({ level: "ok", message: "Page body contains the Screen Plan title." });
      }

      return checks;
    }, { viewport, pageTitle: options.plan?.page?.title || "" });

    if (runtimeProblems.length > 0) {
      browserChecks.push({ level: "error", message: `${runtimeProblems.length} browser runtime problem(s): ${runtimeProblems.slice(0, 8).join(" | ")}` });
    } else {
      browserChecks.push({ level: "ok", message: "No browser console, page, or request errors detected." });
    }

    if (options.screenshot) {
      const screenshotPath = path.resolve(options.screenshot);
      fs.mkdirSync(path.dirname(screenshotPath), { recursive: true });
      await page.screenshot({ path: screenshotPath, fullPage: false });
      browserChecks.push({ level: "ok", message: `Screenshot written to ${screenshotPath}.` });
    }

    return browserChecks;
  } catch (error) {
    return [{ level: options.requireBrowser ? "error" : "warning", message: `Browser checks failed: ${error.message}` }];
  } finally {
    if (browser) await browser.close();
  }
}
