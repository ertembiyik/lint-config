# lint-config

Shared SwiftLint and oxlint rules. `README.md` has the adoption snippets, rule authoring and baselines; this file is the procedure around them.

## Adopting it in a project

1. Pin the latest tag (`gh release view -R ertembiyik/lint-config`) in the `parent_config` URL or the `github:` dependency, as the README shows.
2. Replace the project's linter, don't add a second one: ESLint or Biome goes, and oxfmt (`bun fmt`) takes over formatting where Biome did it. Carry over project rules that still matter as project overrides.
3. Wire the run into the project's `lint` script, its CI check job and its git hooks (`hk`, husky or pre-commit), within the project's CI time budget.
4. Fix small, safe violations in code. A rule that doesn't fit the project is turned off in the project config with a one-line reason; a single line gets a disable comment with a reason. Old Swift violations that are too many to fix go in a SwiftLint `baseline`. Never silence a whole rule set or a whole file.
5. When a rule is wrong in general, not just for this project, fix it here instead: change the rule with a fixture, tag a new version, and move the consumers to it.
6. In the PR, list the rules turned off and why.

## Gotchas found in adoptions

- SwiftLint 0.65.1 ignores `baseline` in a checkout under `/private` (realm/SwiftLint#6909), which includes `/tmp` worktrees. Lint there by passing files with the `/private` prefix removed, or lint from a checkout outside `/private`.
- `--write-baseline` snapshots every current violation, so refreshing a baseline can grandfather new ones. Refresh only to drop fixed entries, and have CI reject added entries for existing rules.
- The remote `parent_config` needs the network on the first run; SwiftLint caches it in `.swiftlint/RemoteConfigCache`, which must stay gitignored.
- oxlint lints an `.astro` file's frontmatter and `<script>` blocks, not its template, and type-aware rules skip `.astro`.
- Run `bun lint`/`oxlint` from the project's own folder: a parent repo's `package.json` script named `lint` shadows Bun's built-in.

## Changing this repo

Every rule change comes with fixtures under `fixtures/` (README, "Add a rule"), `bun test` and `bun run lint` pass, and a new tag follows semver as the README describes. Credit copied rules in `NOTICE`.
