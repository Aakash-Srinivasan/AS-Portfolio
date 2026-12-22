// Stops the build if the downloadable resume would not be deployed correctly.
//
// A missing PDF is not a build error on its own: the host answers the request
// with index.html (the SPA fallback), so visitors "download" a web page or see
// "Page Not Found". This check runs against build/, which is what gets deployed.

const fs = require("fs");
const path = require("path");

const MIN_BYTES = 10 * 1024;

// The path the site links to, read from its single definition.
function readResumePath(root) {
  const source = fs.readFileSync(path.join(root, "src/data/profile.js"), "utf8");
  const match = source.match(/export const RESUME_PDF_PATH = "([^"]+)"/);
  if (!match) throw new Error("resume check: RESUME_PDF_PATH not found in src/data/profile.js");
  return match[1];
}

// Compares every path segment exactly, so a case mismatch fails here even on a
// case-insensitive disk (macOS) instead of only on the case-sensitive host.
function existsWithExactName(base, relativePath) {
  let current = base;
  return relativePath
    .split("/")
    .filter(Boolean)
    .every((segment) => {
      if (!fs.existsSync(current) || !fs.readdirSync(current).includes(segment)) return false;
      current = path.join(current, segment);
      return true;
    });
}

function checkResume(root, buildDir) {
  const resumePath = readResumePath(root);
  const fail = (reason) => {
    throw new Error(
      `resume check failed: build${resumePath} ${reason}. ` +
        `Add the PDF at public${resumePath} (exact name and case) and commit it.`
    );
  };

  if (!existsWithExactName(buildDir, resumePath)) fail("is missing");

  const file = fs.readFileSync(path.join(buildDir, resumePath));
  if (file.length < MIN_BYTES) fail(`is only ${file.length} bytes`);
  if (file.subarray(0, 5).toString("latin1") !== "%PDF-") fail("is not a PDF (no %PDF- header)");
  if (!file.subarray(-1024).toString("latin1").includes("%%EOF")) fail("is truncated (no %%EOF)");

  return { resumePath, bytes: file.length };
}

module.exports = { checkResume };
