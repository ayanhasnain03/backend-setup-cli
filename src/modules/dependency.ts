import { getLatestVersion, type DependencyVersion } from "../api/api.js";
import type { Answers } from "../constants/questions.js";
import { writeFile } from "fs/promises";


export const createDependencies = async (
  answers: Answers
): Promise<{ dependencies: string[]; devDependencies: string[] }> => {
  const isTS = answers.framework === "typescript";

  const dependenciesPromise: Promise<DependencyVersion>[] = [
    getLatestVersion("express"),
  ];

  if (answers.useCors) dependenciesPromise.push(getLatestVersion("cors"));
  if (answers.useMorgan) dependenciesPromise.push(getLatestVersion("morgan"));
  if (answers.useEnvFile) dependenciesPromise.push(getLatestVersion("dotenv"));
  if (answers.useMongoDB) dependenciesPromise.push(getLatestVersion("mongoose"));

  const devDependenciesPromise: Promise<DependencyVersion>[] =
    isTS
      ? [
          getLatestVersion("typescript"),
          getLatestVersion("@types/express"),
          getLatestVersion("@types/node"),
          getLatestVersion("tsx"),
        ]
      : [getLatestVersion("nodemon")];

  if (answers.useCors && isTS)
    devDependenciesPromise.push(getLatestVersion("@types/cors"));
  if (answers.useMorgan && isTS)
    devDependenciesPromise.push(getLatestVersion("@types/morgan"));
  if (answers.usePathAlias && isTS)
    devDependenciesPromise.push(getLatestVersion("tsc-alias"));
  if (answers.useEsLint) {
    devDependenciesPromise.push(getLatestVersion("eslint"));
    devDependenciesPromise.push(getLatestVersion("@eslint/js"));
    devDependenciesPromise.push(getLatestVersion("globals"));
    if (isTS)
      devDependenciesPromise.push(getLatestVersion("typescript-eslint"));
  }

  const dependenciesRaw = await Promise.all(dependenciesPromise);
  const devDependenciesRaw = await Promise.all(devDependenciesPromise);

  const dependencies = dependenciesRaw.map(
    (d) => `"${d.name}": "${d.version}"`
  );
  const devDependencies = devDependenciesRaw.map(
    (d) => `"${d.name}": "${d.version}"`
  );

  return { dependencies, devDependencies };
};

export const createPackageJson = async (
  answers: Answers,
  dependencies: string[],
  devDependencies: string[],
  projectDir: string,
  projectName: string
): Promise<void> => {
  const isTS = answers.framework === "typescript";
  const isEslint = answers.useEsLint;
  const isPath = answers.usePathAlias ?? false;

  const npmScriptsJs: Record<string, string> = {
    start: "set NODE_ENV=PRODUCTION & node app.js",
    dev: "nodemon app.js",
  };
  const npmScriptsTs: Record<string, string> = {
    start: "set NODE_ENV=PRODUCTION & node dist/app.js",
    build: "tsc -p .",
    dev: "tsx watch src/app.ts",
  };

  if (isEslint) {
    npmScriptsJs["lint"] = "eslint . ";
    npmScriptsTs["lint"] = "eslint src";
    npmScriptsJs["lint:fix"] = "eslint . --fix";
    npmScriptsTs["lint:fix"] = "eslint src --fix";
    npmScriptsTs["build"] = "npm run lint && tsc -p .";
  }

  if (isPath) {
    npmScriptsTs["build"] += " && tsc-alias";
  }

  const packageJsonContent = `{
  "name": "${projectName}",
  "version": "1.0.0",
  "description": "",
  "main": ${isTS ? '"dist/app.js"' : '"app.js"'},
  "scripts": ${isTS ? JSON.stringify(npmScriptsTs) : JSON.stringify(npmScriptsJs)},
  "keywords": [],
  "author": "",
  "type": "module",
  "license": "ISC",
  "dependencies": {
    ${dependencies.join(",\n    ")}
  },
  "devDependencies": {
    ${devDependencies.join(",\n    ")}
  }
}
`;

  await writeFile(`${projectDir}/package.json`, packageJsonContent);
};

