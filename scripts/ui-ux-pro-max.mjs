import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();

const files = {
  master: "design-system/MASTER.md",
  home: "design-system/pages/home.md",
  globals: "app/globals.css",
  leadForm: "components/LeadForm.tsx",
  packageJson: "package.json"
};

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), "utf8");
}

function exists(relativePath) {
  return fs.existsSync(path.join(root, relativePath));
}

function assertContains(results, file, patterns) {
  const text = read(file);
  for (const pattern of patterns) {
    results.push({
      ok: text.includes(pattern),
      message: `${file} contains ${pattern}`
    });
  }
}

function check() {
  const results = [];

  for (const file of Object.values(files)) {
    results.push({ ok: exists(file), message: `${file} exists` });
  }

  if (exists(files.master)) {
    assertContains(results, files.master, [
      "UI UX PRO MAX",
      "Accessibility Checklist",
      "Color Tokens",
      "Implementation Workflow"
    ]);
  }

  if (exists(files.home)) {
    assertContains(results, files.home, ["First Viewport", "Mobile Rules", "Validation Before Delivery"]);
  }

  if (exists(files.globals)) {
    assertContains(results, files.globals, ["focus-ring", "prefers-reduced-motion", "button-primary", "input-field"]);
  }

  if (exists(files.leadForm)) {
    assertContains(results, files.leadForm, ["aria-live", "<label", "role={status === \"error\" ? \"alert\" : \"status\"}"]);
  }

  if (exists(files.packageJson)) {
    const packageJson = JSON.parse(read(files.packageJson));
    results.push({ ok: Boolean(packageJson.scripts?.["ux:system"]), message: "package.json has ux:system script" });
    results.push({ ok: Boolean(packageJson.scripts?.["ux:check"]), message: "package.json has ux:check script" });
  }

  const failed = results.filter((result) => !result.ok);
  for (const result of results) {
    console.log(`${result.ok ? "OK" : "FAIL"} ${result.message}`);
  }

  if (failed.length) {
    process.exitCode = 1;
  }
}

function summary() {
  console.log("UI UX PRO MAX project integration");
  console.log("");
  console.log(`Master: ${path.join(root, files.master)}`);
  console.log(`Home override: ${path.join(root, files.home)}`);
  console.log("");
  console.log("Workflow:");
  console.log("1. Read design-system/MASTER.md");
  console.log("2. Read design-system/pages/home.md");
  console.log("3. Run pnpm ux:check");
  console.log("4. Implement scoped UI changes");
  console.log("5. Verify desktop and mobile in browser");
}

const command = process.argv[2] || "summary";

if (command === "check") {
  check();
} else if (command === "summary") {
  summary();
} else {
  console.error(`Unknown command: ${command}`);
  console.error("Use: node scripts/ui-ux-pro-max.mjs [summary|check]");
  process.exit(1);
}
