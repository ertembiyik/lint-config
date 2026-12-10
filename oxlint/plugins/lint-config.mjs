const reasonTag = /^\s*(?:SAFETY|INVARIANT|WORKAROUND|SOURCE):\s*[^\s/]/;
const mark = /^\s*MARK:/;
const license = /Copyright|License|SPDX/;
const lintDirective = /^\s*(?:(?:eslint|oxlint)-(?:enable\b|disable\b.*\s--\s*\S))/;
const toolDirective =
  /^\s*(?:@ts-|[@#]__PURE__|@__NO_SIDE_EFFECTS__|@vite-ignore|webpack[A-Z]\w*:|(?:istanbul|c8|v8) ignore|prettier-ignore|@jsx(?:ImportSource|Runtime|Frag)?\b)/;
const tripleSlashDirective = /^\/\s*<(?:reference|amd-module)\b/;

function allowed(comment) {
  const text = comment.value;
  if (comment.type === "Block" && text.startsWith("*")) {
    return true;
  }
  if (comment.type === "Line" && tripleSlashDirective.test(text)) {
    return true;
  }
  return [reasonTag, mark, license, lintDirective, toolDirective].some((pattern) => pattern.test(text));
}

const message =
  "A comment goes stale and nothing checks it. Say it in a name or a type, fix the cause instead of explaining a workaround, or keep one line that starts with a reason tag: `// INVARIANT:`, `// SAFETY:`, `// WORKAROUND:` or `// SOURCE:`. JSDoc, `// MARK:`, license headers, tool directives and `// oxlint-disable… -- <reason>` lines stay.";

export default {
  meta: { name: "lint-config" },
  rules: {
    "noise-comment": {
      meta: { type: "suggestion", docs: { description: "Allow a comment only as JSDoc, a directive, a license header or with a reason tag." } },
      create(context) {
        return {
          Program() {
            for (const comment of context.sourceCode.getAllComments()) {
              if ((comment.type === "Line" || comment.type === "Block") && !allowed(comment)) {
                context.report({ loc: comment.loc, message });
              }
            }
          },
        };
      },
    },
  },
};
