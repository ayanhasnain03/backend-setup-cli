#!/usr/bin/env node
import inquirer, { type DistinctQuestion } from "inquirer";
import { questions, type Answers } from "./constants/questions.js";
import chalk from "chalk";
import { createProjectDir } from "./modules/create-dir.js";
const parseArgs = () => {
    const args = process.argv.slice(2);
    const flags = {
        skipPrompts: args.includes("-y") || args.includes("--yes"), // use to skip the prompts
        projectName: args.find((arg) => !arg.startsWith("-")) || "my-app", // use to get the project name
    } as const;
    return flags;
}
const getAnswers = async () => {
    const flags = parseArgs();
    if (flags.skipPrompts) {
        return {
            name: flags.projectName,
            framework: "typescript",
            useMongoDB: false,
            useCors: true,
            useErrorHandler: false,
            useLogger: false,
            useEnvFile: true,
            useMorgan: false,
            useDocker: false,
            useEsLint: false,
            usePathAlias: false,
            useAutoInstall: false,
        };
    }

    return inquirer.prompt(questions as DistinctQuestion<Answers>[]);


}
const main = async () => {
    try {
        console.log(chalk.green("Starting project setup..."));
        const answers = await getAnswers();
        const projectName = answers['name'];
        const projectDir = `./${projectName}`;
        await createProjectDir(projectDir, answers as Answers);

        console.log(chalk.green("Project setup completed successfully!"));
    } catch (error) {
        console.error(chalk.red("Project setup failed:", error));
        process.exit(1);
    }
}

main();
