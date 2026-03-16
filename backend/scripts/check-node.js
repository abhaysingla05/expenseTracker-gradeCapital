const version = process.versions.node;
const major = Number(version.split(".")[0]);
const supportedMajors = new Set([20, 22, 23, 24]);

if (!supportedMajors.has(major)) {
  console.error(
    [
      "",
      "Unsupported Node.js version for this backend.",
      `Current: ${version}`,
      "Use Node 24 (recommended) or another supported version: 20, 22, 23, 24.",
      "Example:",
      "  nvm install 24",
      "  nvm use 24",
      "",
    ].join("\n")
  );
  process.exit(1);
}
