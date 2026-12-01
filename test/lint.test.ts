import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync, realpathSync } from "node:fs";
import { basename, dirname, join, relative } from "node:path";

const root = realpathSync(join(import.meta.dir, ".."));
const marker = "// ✗";

type Violation = { file: string; line: number; rule: string };

function run(command: Array<string>): string {
  const result = Bun.spawnSync(command, { cwd: root, stdout: "pipe", stderr: "pipe" });
  const stdout = result.stdout.toString();
  if (stdout.trim() === "") {
    throw new Error(`${command.join(" ")} printed nothing:\n${result.stderr.toString()}`);
  }
  return stdout;
}

function swiftlintViolations(): Array<Violation> {
  const output = run([
    "swiftlint", "lint", "--no-cache", "--quiet", "--reporter", "json",
    "--config", "swiftlint/base.yml", "fixtures/swiftlint",
  ]);
  const parsed: Array<{ file: string; line: number; rule_id: string }> = JSON.parse(output);
  // SwiftLint drops the /private prefix of a macOS temp path, so compare real paths.
  return parsed.map((v) => ({ file: relative(root, realpathSync(v.file)), line: v.line, rule: v.rule_id }));
}

function oxlintViolations(): Array<Violation> {
  const output = run([
    process.execPath, join(root, "node_modules/oxlint/bin/oxlint"), "--format", "json", "-c", "oxlint/base.json", "fixtures/oxlint",
  ]);
  const parsed: { diagnostics: Array<{ code: string; filename: string; labels: Array<{ span: { line: number } }> }> } =
    JSON.parse(output);
  return parsed.diagnostics.map((d) => ({
    file: d.filename,
    // The last label points at the offending code; earlier ones give context, such as the enclosing function.
    line: d.labels.at(-1)?.span.line ?? 0,
    // "typescript(no-floating-promises)" -> "typescript/no-floating-promises", "eslint(no-console)" -> "no-console"
    rule: d.code.replace(/^eslint\((.*)\)$/, "$1").replace(/^(\w+)\((.*)\)$/, "$1/$2"),
  }));
}

function markedLines(file: string): Array<number> {
  return readFileSync(join(root, file), "utf8")
    .split("\n")
    .flatMap((text, index) => (text.includes(marker) ? [index + 1] : []));
}

function fixtures(directory: string): Array<string> {
  return readdirSync(join(root, directory), { recursive: true, encoding: "utf8" })
    .filter((path) => /^(bad|good)\.(swift|tsx?)$/.test(basename(path)))
    .map((path) => join(directory, path))
    .sort();
}

function check(directory: string, violations: Array<Violation>): void {
  for (const file of fixtures(directory)) {
    // The rule is the fixture's top folder under the linter's directory; "__" stands for "/".
    const rule = relative(directory, dirname(file)).split("/")[0]?.replace("__", "/") ?? "";
    const inFile = violations.filter((v) => v.file === file);

    if (basename(file).startsWith("bad")) {
      test(`${rule} fires on every marked line of ${file}`, () => {
        const lines = inFile.filter((v) => v.rule === rule).map((v) => v.line);
        expect([...new Set(lines)].sort((a, b) => a - b)).toEqual(markedLines(file));
      });
    } else {
      test(`${file} is clean`, () => {
        expect(inFile).toEqual([]);
      });
    }
  }
}

describe("swiftlint/base.yml", () => {
  check("fixtures/swiftlint", swiftlintViolations());
});

describe("oxlint/base.json", () => {
  check("fixtures/oxlint", oxlintViolations());
});
