import { mkdirSync } from "fs";
import type { Answers } from "../constants/questions.js";

const recursive = { recursive: true } as const;

export const createProjectDir = async (
  projectDir: string,
  answers: Answers
): Promise<void> => {
  const isTS = answers.framework === "typescript";

  if (isTS) {
    mkdirSync(projectDir, recursive);
    mkdirSync(`${projectDir}/src`, recursive);
    mkdirSync(`${projectDir}/src/routes`, recursive);
    mkdirSync(`${projectDir}/src/models`, recursive);
    mkdirSync(`${projectDir}/src/controllers`, recursive);
    mkdirSync(`${projectDir}/src/middlewares`, recursive);
    mkdirSync(`${projectDir}/src/utils`, recursive);
    mkdirSync(`${projectDir}/src/lib`, recursive);
    mkdirSync(`${projectDir}/tests`, recursive);
  } else {
    mkdirSync(projectDir, recursive);
    mkdirSync(`${projectDir}/routes`, recursive);
    mkdirSync(`${projectDir}/models`, recursive);
    mkdirSync(`${projectDir}/controllers`, recursive);
    mkdirSync(`${projectDir}/middlewares`, recursive);
    mkdirSync(`${projectDir}/utils`, recursive);
    mkdirSync(`${projectDir}/lib`, recursive);
    mkdirSync(`${projectDir}/tests`, recursive);
  }
};
