// CommonJS under verbatimModuleSyntax: `import x = require()` is the typed way to load a module.
import path = require("node:path");

export const join = (file: string): string => path.join(".", file);
