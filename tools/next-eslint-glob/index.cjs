/* eslint-disable @typescript-eslint/no-require-imports -- The Next.js plugin loads this adapter with require(). */
const { globSync } = require("tinyglobby");
const { isAbsolute } = require("node:path");

// Next.js 16.4.0 uses only fast-glob.globSync to resolve settings.next.rootDir.
// Keep this override scoped to that plugin version: this is not the full fast-glob API.
// It avoids fast-glob -> micromatch -> braces (GHSA-vfj7-8cjw-p6xm).
// Remove the adapter when the plugin ships a dependency chain with a published fix.
exports.globSync = (patterns, options = {}) =>
  globSync(patterns, {
    ...options,
    absolute: options.absolute ?? (typeof patterns === "string" && isAbsolute(patterns)),
    expandDirectories: false,
  }).map((entry) =>
    options.onlyDirectories ? entry.replace(/\/$/, "") : entry
  );
