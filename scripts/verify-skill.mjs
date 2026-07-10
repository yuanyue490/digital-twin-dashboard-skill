import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const browserMode = process.argv.includes("--browser");
const errors = [];
const notes = [];

for (const required of ["SKILL.md", "agents/openai.yaml", "references", "scripts", "assets/systems", "assets/examples"]) {
  if (!fs.existsSync(path.join(root, required))) errors.push(`Missing required path: ${required}`);
}

validateFrontmatter();
validateJsonFiles();
validateCheckerGuardrails();
validateDesignSystems();
validateExamples();

for (const note of notes) console.log(`OK: ${note}`);
for (const error of errors) console.error(`ERROR: ${error}`);
console.log(`\nSkill verification: ${errors.length} error(s), ${notes.length} successful check(s).`);
process.exit(errors.length > 0 ? 1 : 0);

function validateFrontmatter() {
  const content = fs.readFileSync(path.join(root, "SKILL.md"), "utf8");
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) {
    errors.push("SKILL.md frontmatter is missing or malformed.");
    return;
  }
  const keys = match[1].split(/\r?\n/).map((line) => line.match(/^([a-zA-Z0-9_-]+):/)?.[1]).filter(Boolean);
  if (!keys.includes("name") || !keys.includes("description")) errors.push("SKILL.md frontmatter must include name and description.");
  const unexpected = keys.filter((key) => !["name", "description"].includes(key));
  if (unexpected.length > 0) errors.push(`SKILL.md frontmatter has unsupported keys: ${unexpected.join(", ")}`);
  const name = match[1].match(/^name:\s*(.+)$/m)?.[1]?.trim() || "";
  if (!/^[a-z0-9-]{1,64}$/.test(name)) errors.push(`Invalid skill name: ${name}`);
  else notes.push("SKILL.md frontmatter is valid.");
}

function validateJsonFiles() {
  const jsonFiles = walk(root).filter((file) => file.endsWith(".json"));
  for (const file of jsonFiles) {
    try {
      JSON.parse(fs.readFileSync(file, "utf8"));
    } catch (error) {
      errors.push(`Invalid JSON ${path.relative(root, file)}: ${error.message}`);
    }
  }
  if (!errors.some((error) => error.startsWith("Invalid JSON"))) notes.push(`${jsonFiles.length} JSON file(s) are valid.`);
}

function validateDesignSystems() {
  const systemsRoot = path.join(root, "assets", "systems");
  const required = ["SYSTEM.json", "DESIGN.md", "TOKENS.json", "COMPONENTS.json", "CHARTS.json", "SCENE.json", "LAYOUT.json", "ASSET_MAP.json", "COMPONENT_SHOWCASE.html", "assets"];
  for (const entry of fs.readdirSync(systemsRoot, { withFileTypes: true }).filter((item) => item.isDirectory())) {
    const systemRoot = path.join(systemsRoot, entry.name);
    for (const item of required) {
      if (!fs.existsSync(path.join(systemRoot, item))) errors.push(`${entry.name} is missing ${item}.`);
    }
    const manifestPath = path.join(systemRoot, "SYSTEM.json");
    if (!fs.existsSync(manifestPath)) continue;
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    if (manifest.name !== entry.name) errors.push(`${entry.name} SYSTEM.json has mismatched name.`);
    for (const target of Object.values(manifest.entrypoints || {})) {
      if (!fs.existsSync(path.join(systemRoot, target))) errors.push(`${entry.name} manifest points to missing file: ${target}`);
    }
    if (browserMode) {
      const showcase = path.join(systemRoot, manifest.entrypoints?.showcase || "COMPONENT_SHOWCASE.html");
      const checker = path.join(root, "scripts", "check-screen-output.mjs");
      const result = spawnSync(process.execPath, [checker, "--html", showcase, "--require-browser"], { cwd: root, encoding: "utf8" });
      if (result.status !== 0) errors.push(`${entry.name} showcase failed browser checks:\n${result.stdout}${result.stderr}`);
      else notes.push(`${entry.name} showcase passes browser checks.`);
    }
  }
  if (!errors.some((error) => error.includes(" is missing ") || error.includes("manifest"))) notes.push("All design-system packages are complete.");
}

function validateCheckerGuardrails() {
  const checker = path.join(root, "scripts", "check-screen-output.mjs");
  const sourcePlan = path.join(root, "assets", "examples", "standard-shanghai-pudong-smart-city", "screen-plan.json");
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), "digital-twin-dashboard-verify-"));

  try {
    const missingReason = JSON.parse(fs.readFileSync(sourcePlan, "utf8"));
    delete missingReason.layout.reason;
    const missingReasonPath = path.join(tempRoot, "missing-layout-reason.json");
    fs.writeFileSync(missingReasonPath, JSON.stringify(missingReason));

    const falsePass = JSON.parse(fs.readFileSync(sourcePlan, "utf8"));
    falsePass.generationGate.status = "Pass";
    const falsePassPath = path.join(tempRoot, "false-pass.json");
    fs.writeFileSync(falsePassPath, JSON.stringify(falsePass));

    for (const testPath of [missingReasonPath, falsePassPath]) {
      const result = spawnSync(process.execPath, [checker, "--plan", testPath], { cwd: root, encoding: "utf8" });
      if (result.status === 0) errors.push(`Checker accepted invalid fixture: ${path.basename(testPath)}`);
    }
    if (!errors.some((error) => error.startsWith("Checker accepted invalid fixture"))) notes.push("Screen Plan guardrails reject invalid plans.");
  } finally {
    fs.rmSync(tempRoot, { recursive: true, force: true });
  }
}

function validateExamples() {
  const examplesRoot = path.join(root, "assets", "examples");
  const checker = path.join(root, "scripts", "check-screen-output.mjs");
  for (const entry of fs.readdirSync(examplesRoot, { withFileTypes: true }).filter((item) => item.isDirectory())) {
    const plan = path.join(examplesRoot, entry.name, "screen-plan.json");
    const html = path.join(examplesRoot, entry.name, "index.html");
    if (!fs.existsSync(plan) || !fs.existsSync(html)) {
      errors.push(`${entry.name} must include screen-plan.json and index.html.`);
      continue;
    }
    const args = [checker, "--plan", plan];
    if (browserMode) args.push("--html", html, "--require-browser");
    const result = spawnSync(process.execPath, args, { cwd: root, encoding: "utf8" });
    if (result.status !== 0) errors.push(`${entry.name} failed output checks:\n${result.stdout}${result.stderr}`);
    else notes.push(`${entry.name} passes ${browserMode ? "plan and browser" : "plan"} checks.`);
  }
}

function walk(directory) {
  const files = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if ([".git", "node_modules"].includes(entry.name)) continue;
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...walk(fullPath));
    else files.push(fullPath);
  }
  return files;
}
