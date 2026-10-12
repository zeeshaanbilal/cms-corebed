import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";

const require = createRequire(import.meta.url);
const { getRootDirs } = require("@next/eslint-plugin-next/dist/utils/get-root-dirs");
const pluginRequire = createRequire(require.resolve("@next/eslint-plugin-next"));

test("Next.js resolves root directories through the safe matcher", () => {
  assert.equal(pluginRequire("fast-glob"), require("./index.cjs"));
  const fixture = mkdtempSync(path.join(tmpdir(), "corebed-eslint-"));
  const root = fixture.replaceAll("\\", "/");
  const previousCwd = process.cwd();
  try {
    mkdirSync(path.join(fixture, "apps", "shop", "nested"), { recursive: true });
    mkdirSync(path.join(fixture, "apps", "admin"), { recursive: true });
    writeFileSync(path.join(fixture, "apps", "readme.txt"), "fixture");
    const resolve = (rootDir) => getRootDirs({
      cwd: root,
      settings: { next: rootDir === undefined ? {} : { rootDir } },
    }).sort();

    assert.deepEqual(resolve(), [root]);
    assert.deepEqual(resolve(`${root}/apps/shop`), [`${root}/apps/shop`]);
    assert.deepEqual(resolve(`${root}/apps/*`), [`${root}/apps/admin`, `${root}/apps/shop`]);
    assert.deepEqual(resolve(`${root}/apps/{shop,admin}`), [`${root}/apps/admin`, `${root}/apps/shop`]);
    assert.deepEqual(resolve([`${root}/apps/shop`, `${root}/apps/admin`]), [`${root}/apps/admin`, `${root}/apps/shop`]);
    assert.deepEqual(resolve(`${root}/missing/*`), []);
    assert.deepEqual(resolve(path.join(fixture, "apps", "shop")), [`${root}/apps/shop`]);
    process.chdir(fixture);
    assert.deepEqual(resolve("apps/shop"), ["apps/shop"]);
    assert.deepEqual(resolve("apps/*"), ["apps/admin", "apps/shop"]);
    assert.deepEqual(resolve("apps/{shop,admin}"), ["apps/admin", "apps/shop"]);
  } finally {
    process.chdir(previousCwd);
    assert.equal(path.dirname(fixture), path.resolve(tmpdir()));
    assert.ok(path.basename(fixture).startsWith("corebed-eslint-"));
    rmSync(fixture, { recursive: true, force: true });
  }
});
