const { execSync } = require("node:child_process");

function run(command) {
  execSync(command, { stdio: "inherit" });
}

function setup() {
  console.log("[setup] Verifying Cypress binary...");
  run("npx cypress verify");
  console.log("[setup] Cypress is ready.");
}

try {
  setup();
} catch (error) {
  console.error("[setup] Setup failed. Run 'npm run verify' to see details.");
  process.exit(1);
}
