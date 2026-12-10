# lint-config

Shared lint rules for Swift (SwiftLint) and TypeScript (oxlint). Each rule catches one class of sloppy code that agents and people tend to write, fails as an error, and its message says what to write instead.

- `swiftlint/base.yml`: custom rules plus a few opt-in SwiftLint rules. Built-in style rules stay off; a formatter owns style.
- `oxlint/base.json`: [@cloudflare/oxlint-config](https://github.com/cloudflare/oxlint-config) inlined as JSON, plus anti-slop rules built from oxlint's own rules. One rule oxlint can't express, `lint-config/noise-comment`, lives in `oxlint/plugins/lint-config.mjs`, a JavaScript plugin with no dependencies.

## Adopt

### Swift

In the project's `.swiftlint.yml`:

```yaml
parent_config: https://raw.githubusercontent.com/ertembiyik/lint-config/v0.2.1/swiftlint/base.yml
```

SwiftLint fetches the file on each run and caches it in `.swiftlint/RemoteConfigCache` next to where it runs, adding that folder to `.gitignore`. Offline, it uses the cache; the first run needs the network. `remote_timeout` and `remote_timeout_if_cached` set the fetch timeouts (2 s and 1 s by default).

The child config adds its own `custom_rules`, turns base rules off with `disabled_rules` (for example `no_auto_layout` in an Auto Layout codebase), and turns more built-in rules on with `opt_in_rules`.

`print_in_sources` skips, and `task_sleep_in_tests` covers, files in a test target's folder: a path component ending in `Tests` (`Tests/`, `AppTests/`, `AppUITests/`).

Opt-in rules the base leaves out:

- `unhandled_throwing_task` also fires when the only `try` sits in a nested closure whose error is already handled, such as `try? database.read { try … }`. Turn it on with `opt_in_rules: [unhandled_throwing_task]` and an `unhandled_throwing_task: { severity: error }` entry if the false positives are rare in your code.

SwiftLint can't scope a built-in rule by path, so `force_unwrapping` covers tests too. When SwiftFormat's `noForceUnwrapInTests` owns test code, put a nested config in the test folder:

```yaml
# Tests/.swiftlint.yml
disabled_rules:
  - force_unwrapping
```

### TypeScript

```sh
bun add -d oxlint oxlint-tsgolint github:ertembiyik/lint-config#v0.2.1
```

`.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "extends": ["./node_modules/lint-config/oxlint/base.json"]
}
```

Run `oxlint`. The base turns on type-aware rules (`options.typeAware`), which need `oxlint-tsgolint` and a `tsconfig.json`. Rules and `overrides` in the project's config win over the base.

`env` and `globals` don't carry through `extends`, so a project that lints JavaScript (or Astro, Svelte, Vue) repeats them. TypeScript files are unaffected: `no-undef` is off there and the compiler checks names.

```json
{
  "extends": ["./node_modules/lint-config/oxlint/base.json"],
  "env": { "browser": true, "builtin": true, "es2024": true, "node": true },
  "overrides": [{ "files": ["**/*.astro"], "globals": { "Astro": "readonly" } }]
}
```

Test files (`*.test.ts`, `*.spec.ts` and the like, and anything under `test/`, `tests/`, `e2e/` or `__tests__/`) relax the rules that fight assertions on parsed data: the `no-unsafe-*` family, `no-non-null-assertion`, `await-thenable` (bun:test types `.rejects` as non-thenable), `consistent-function-scoping` and `only-throw-error`.

`no-misused-promises` lets a JSX attribute take an async handler (`onClick={async () => …}`) and still checks every other place a void return is expected. `no-require-imports` allows `import x = require("x")`, the typed form a `.cts` file under `verbatimModuleSyntax` needs.

Style is the formatter's job, so the base has no rule that only picks between equivalent spellings (`curly`, `array-type`, `object-shorthand`, `numeric-separators-style` and the like).

Project-specific needs go in the project's config. Two common ones:

```json
{
  "overrides": [
    {
      "files": ["apps/api/**"],
      "rules": { "no-console": "off" }
    },
    {
      "files": ["apps/web/**"],
      "rules": {
        "typescript/only-throw-error": [
          "error",
          { "allow": [{ "from": "package", "package": "@tanstack/router-core", "name": "Redirect" }] }
        ]
      }
    }
  ]
}
```

The first lets Worker code log to Workers Logs; the second lets TanStack Router redirect by throwing its `Redirect`.

#### Indexed reads

With `noUncheckedIndexedAccess`, `values[i]` is `T | undefined`. The base bans `!` and narrowing casts (`no-unsafe-type-assertion`), so handle the `undefined`:

- Iterate instead of indexing: `for (const value of values)`, `values.entries()`, `map`, destructuring.
- Narrow the read once: `const value = values[i]; if (value === undefined) throw new RangeError(…);`, or a small `at(values, i)` helper that does the same.
- Give a fallback where one is correct: `values[i] ?? 0`.
- In a measured hot loop over typed arrays, where a check per read costs, turn `typescript/no-non-null-assertion` off for that one file in `overrides` with a reason.

## Comments

`noise_comment` (SwiftLint) and `lint-config/noise-comment` (oxlint) fail every code comment except:

- doc comments: `///` and `/** */` in Swift, JSDoc `/** */` in TypeScript;
- `// MARK:` lines;
- one line that starts with a reason tag and says the reason: `// INVARIANT:`, `// SAFETY:`, `// WORKAROUND:` or `// SOURCE:` (where a measured constant comes from);
- license headers: a comment that mentions `Copyright`, `License` or `SPDX`;
- lint directives with a reason: `// swiftlint:disable… <rules> - <reason>`, `// oxlint-disable… <rules> -- <reason>`, and their `enable` lines;
- other tool directives: `swiftformat:`, `periphery:ignore` and a package manifest's `swift-tools-version:` in Swift; `@ts-` (which `ban-ts-comment` judges), `/// <reference>`, `@__PURE__`, `@vite-ignore`, `webpack…:`, coverage and `prettier-ignore` comments in TypeScript.

Anything else should be a name, a type or a fix. A tag covers its own line only: a reason that needs a paragraph belongs in the commit message or the doc comment. The SwiftLint rule reads a `//` as a comment when it follows whitespace and isn't inside a string, so a comment glued to code (`foo()// note`) passes.

## Add a rule

1. Add the rule to `swiftlint/base.yml` or `oxlint/base.json` with severity `error`. For SwiftLint, write a `message` that names the fix: what to write instead, and the `swiftlint:disable` line with a reason for the case where the pattern is intended. For oxlint, prefer a rule whose help text names the fix, or `no-restricted-*` with a `message`; only a rule no built-in rule can express goes in `oxlint/plugins/lint-config.mjs`.
2. Add `fixtures/swiftlint/<rule>/` or `fixtures/oxlint/<rule>/` (`__` stands for `/`, as in `typescript__no-floating-promises`) holding `bad.swift`/`bad.ts`, where every line that must fire ends with `// ✗`, and `good.swift`/`good.ts`/`good.tsx`, which must be clean under the whole config. A rule scoped by path puts its fixtures under a matching folder, such as `fixtures/swiftlint/task_sleep_in_tests/Tests/`.
3. Run `bun test`, which needs `swiftlint` on the `PATH`, and `bun run lint`, which lints this repo's own TypeScript with the base.

## Versions

Releases are git tags (`v0.1.0`). Projects pin a tag in the URL or the dependency and move to a new one on purpose: a new rule can fail a project's lint. Adding or tightening a rule bumps the minor version; fixes that fire less bump the patch.

## Old violations

SwiftLint: record the current violations once, then lint against the record so only new code must pass.

```sh
swiftlint lint --write-baseline .swiftlint-baseline.json
```

```yaml
baseline: .swiftlint-baseline.json
```

oxlint has no stable baseline. Turn a rule to `"warn"` for legacy paths in the project's `overrides`, or mark single lines with `// oxlint-disable-next-line <rule> -- <reason>`.

For `noise_comment`, a baseline only hides comments that already went stale: delete or tag them in one cleanup change instead.

## License

MIT. `NOTICE` credits the projects some rules come from; their licenses are in `licenses/`.
