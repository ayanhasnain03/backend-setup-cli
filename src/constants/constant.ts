// ─── Docker ─────────────────────────────────────────────────────────────────

const dockerIgnoreContent = `# Dependencies
node_modules
npm-debug.log*
pnpm-debug.log*
yarn-debug.log*
yarn-error.log*
.pnpm-store

# Build output (rebuilt in container if needed)
dist
build
*.tsbuildinfo

# Environment and secrets
.env
.env.*
!.env.example

# Version control
.git
.gitignore

# IDE and OS
.idea
.vscode
*.swp
*.swo
.DS_Store
Thumbs.db

# Testing and coverage
coverage
.nyc_output
*.test.js
*.spec.js
__tests__
__mocks__

# Documentation and misc
README.md
*.md
LICENSE
.editorconfig
.prettierrc
.eslintrc*
`;

// ─── Error handler (proper Error subclass with prototype fix) ───────────────

const tsErrorHandler = `import { Request, Response, NextFunction } from "express";

export class AppError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;

  constructor(message: string, statusCode = 500, isOperational = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    Object.setPrototypeOf(this, AppError.prototype);
    Error.captureStackTrace(this, this.constructor);
  }
}

export const errorHandler = (
  err: Error | AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  const statusCode = err instanceof AppError ? err.statusCode : 500;
  const message = err.message || "Internal Server Error";
  res.status(statusCode).json({ success: false, message });
};
`;

const jsErrorHandler = `export class AppError extends Error {
  constructor(message, statusCode = 500, isOperational = true) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    Object.setPrototypeOf(this, AppError.prototype);
    Error.captureStackTrace(this, this.constructor);
  }
}

export const errorHandler = (err, _req, res, _next) => {
  const statusCode = err instanceof AppError ? err.statusCode : 500;
  const message = err.message || "Internal Server Error";
  res.status(statusCode).json({ success: false, message });
};
`;

// ─── Logger ────────────────────────────────────────────────────────────────

const tsLogger = `const LOG_LEVELS = ["debug", "info", "warn", "error"] as const;
type LogLevel = (typeof LOG_LEVELS)[number];

const currentLevel: LogLevel = (process.env.LOG_LEVEL as LogLevel) || "info";

function shouldLog(level: LogLevel): boolean {
  return LOG_LEVELS.indexOf(level) >= LOG_LEVELS.indexOf(currentLevel);
}

function formatMessage(level: string, message: string, meta?: object): string {
  const timestamp = new Date().toISOString();
  const metaStr = meta ? " " + JSON.stringify(meta) : "";
  return \`[\${timestamp}] \${level.toUpperCase()}: \${message}\${metaStr}\`;
}

export const logger = {
  debug(message: string, meta?: object): void {
    if (shouldLog("debug")) console.debug(formatMessage("debug", message, meta));
  },
  info(message: string, meta?: object): void {
    if (shouldLog("info")) console.info(formatMessage("info", message, meta));
  },
  warn(message: string, meta?: object): void {
    if (shouldLog("warn")) console.warn(formatMessage("warn", message, meta));
  },
  error(message: string, meta?: object): void {
    if (shouldLog("error")) console.error(formatMessage("error", message, meta));
  },
};
`;

const jsLogger = `const LOG_LEVELS = ["debug", "info", "warn", "error"];
const currentLevel = process.env.LOG_LEVEL || "info";

function shouldLog(level) {
  return LOG_LEVELS.indexOf(level) >= LOG_LEVELS.indexOf(currentLevel);
}

function formatMessage(level, message, meta) {
  const timestamp = new Date().toISOString();
  const metaStr = meta ? " " + JSON.stringify(meta) : "";
  return \`[\${timestamp}] \${level.toUpperCase()}: \${message}\${metaStr}\`;
}

export const logger = {
  debug(message, meta) {
    if (shouldLog("debug")) console.debug(formatMessage("debug", message, meta));
  },
  info(message, meta) {
    if (shouldLog("info")) console.info(formatMessage("info", message, meta));
  },
  warn(message, meta) {
    if (shouldLog("warn")) console.warn(formatMessage("warn", message, meta));
  },
  error(message, meta) {
    if (shouldLog("error")) console.error(formatMessage("error", message, meta));
  },
};
`;

// ─── ESLint (flat config – ESLint 9+) ───────────────────────────────────────

const eslintConfigJs = `import js from "@eslint/js";
import globals from "globals";

export default [
  js.configs.recommended,
  {
    languageOptions: {
      globals: { ...globals.node },
      parserOptions: { ecmaVersion: "latest", sourceType: "module" },
    },
    rules: {
      "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
      "no-console": "off",
    },
  },
];
`;

const eslintConfigTs = `import js from "@eslint/js";
import tseslint from "typescript-eslint";
import globals from "globals";

export default [
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: {
      globals: { ...globals.node },
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        project: true,
      },
    },
    rules: {
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
      "@typescript-eslint/no-explicit-any": "warn",
      "no-console": "off",
    },
  },
];
`;

// ─── Prettier ───────────────────────────────────────────────────────────────

const prettierConfig = `{
  "semi": true,
  "singleQuote": false,
  "tabWidth": 2,
  "trailingComma": "es5",
  "printWidth": 100
}
`;

// ─── EditorConfig ───────────────────────────────────────────────────────────

const editorConfig = `root = true

[*]
indent_style = space
indent_size = 2
end_of_line = lf
charset = utf-8
trim_trailing_whitespace = true
insert_final_newline = true

[*.md]
trim_trailing_whitespace = false
`;

// ─── Exports ────────────────────────────────────────────────────────────────

export {
  dockerIgnoreContent,
  tsErrorHandler,
  jsErrorHandler,
  tsLogger,
  jsLogger,
  eslintConfigJs,
  eslintConfigTs,
  prettierConfig,
  editorConfig,
};
