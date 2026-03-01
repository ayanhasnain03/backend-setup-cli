import type { DistinctQuestion } from "inquirer";

export interface Answers {
    name: string;
    framework: "javascript" | "typescript";
    useMongoDB: boolean;
    useCors: boolean;
    useErrorHandler: boolean;
    useLogger: boolean;
    useEsLint: boolean;
    useEnvFile: boolean;
    useMorgan: boolean;
    useDocker: boolean;
    usePathAlias?: boolean;
    useAutoInstall: boolean;
}

const FRAMEWORK_CHOICES = ["javascript", "typescript"] as const;

export const questions: DistinctQuestion<Answers>[] = [
    {
        type: "input",
        name: "name",
        message: "Enter your project name",
        default: "my-app",
    },
    {
        type: "select",
        name: "framework",
        message: "Select your preferred language",
        choices: [...FRAMEWORK_CHOICES],
    },
    {
        type: "confirm",
        name: "useMongoDB",
        message: "Do you want to use MongoDB?",
        default: true,
    },
    {
        type: "confirm",
        name: "useCors",
        message: "Do you want to use CORS?",
        default: false,
    },
    {
        type: "confirm",
        name: "useErrorHandler",
        message: "Do you want to use a global error handler?",
        default: true,
    },
    {
        type: "confirm",
        name: "useLogger",
        message: "Do you want to use a logger?",
        default: true,
    },
    {
        type: "confirm",
        name: "useEsLint",
        message: "Do you want to use ESLint for code linting?",
        default: true,
    },
    {
        type: "confirm",
        name: "useEnvFile",
        message: "Do you want to use a .env file for environment variables?",
        default: true,
    },
    {
        type: "confirm",
        name: "useMorgan",
        message: "Do you want to use Morgan for HTTP request logging?",
        default: true,
    },
    {
        type: "confirm",
        name: "useDocker",
        message: "Do you want to use Docker?",
        default: false,
    },
    {
        type: "confirm",
        name: "usePathAlias",
        message: "Do you want to use path aliases (e.g. @/src)?",
        default: true,
        when: (answers) => answers.framework === "typescript",
    },
    {
        type: "confirm",
        name: "useAutoInstall",
        message: "Do you want to install dependencies automatically?",
        default: true,
    },
];
