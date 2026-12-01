# lint-config

Shared lint rules for Swift (SwiftLint) and TypeScript (oxlint). Each rule catches one class of sloppy code that agents and people tend to write, fails as an error, and its message says what to write instead.

- `swiftlint/base.yml`: custom rules plus a few opt-in SwiftLint rules. Built-in style rules stay off; a formatter owns style.
- `oxlint/base.json`: [@cloudflare/oxlint-config](https://github.com/cloudflare/oxlint-config) inlined as JSON, plus anti-slop rules built from oxlint's own rules. No JavaScript plugins.

## Adopt

### Swift

In the project's `.swiftlint.yml`:

```yaml
parent_config: https://raw.githubusercontent.com/ertembiyik/lint-config/v0.1.0/swiftlint/base.yml
```

SwiftLint fetches the file on each run and caches it in `.swiftlint/RemoteConfigCache` next to where it runs, adding that folder to `.gitignore`. Offline, it uses the cache; the first run needs the network. `remote_timeout` and `remote_timeout_if_cached` set the fetch timeouts (2 s and 1 s by default).

The child config adds its own `custom_rules`, turns base rules off with `disabled_rules` (for example `no_auto_layout` in an Auto Layout codebase), and turns more built-in rules on with `opt_in_rules`.

### TypeScript

```sh
bun add -d oxlint oxlint-tsgolint github:ertembiyik/lint-config#v0.1.0
```

`.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "extends": ["./node_modules/lint-config/oxlint/base.json"]
}
```

Run `oxlint`. The base turns on type-aware rules (`options.typeAware`), which need `oxlint-tsgolint` and a `tsconfig.json`. Rules and `overrides` in the project's config win over the base.

## Add a rule

1. Add the rule to `swiftlint/base.yml` or `oxlint/base.json` with severity `error`. For SwiftLint, write a `message` that names the fix: what to write instead, and the `swiftlint:disable` line with a reason for the case where the pattern is intended. For oxlint, prefer a rule whose help text names the fix, or `no-restricted-*` with a `message`.
2. Add `test/swiftlint/<rule>/` or `test/oxlint/<rule>/` (`__` stands for `/`, as in `typescript__no-floating-promises`) holding `bad.swift`/`bad.ts`, where every line that must fire ends with `// ✗`, and `good.swift`/`good.ts`, which must be clean under the whole config. A rule scoped by path puts its fixtures under a matching folder, such as `test/swiftlint/task_sleep_in_tests/Tests/`.
3. Run `bun test`. It needs `swiftlint` on the `PATH`.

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

## License

MIT. `NOTICE` credits the projects some rules come from; their licenses are in `licenses/`.
