import { writeFileSync, mkdirSync } from "fs";
import type { Answers } from "./constants/questions.js";
import { getTsConfigContent } from "./modules/tsconfig.js";
interface FileContent {
    importLines: string[];
    answers: Answers;
    middlewareLines: string[];
}
export const getFileContent = (fileContent: FileContent) => {
    const { answers } = fileContent;
    const envConfig = fileContent.answers.useEnvFile
        ? `dotenv.config();` : "";
    const corsConfig = answers.useCors
        ? `app.use(cors());` : "";
    const errorHandlerConfig = answers.useErrorHandler
        ? `app.use(errorHandler);` : "";
    const mongodbConfig = fileContent.answers.useMongoDB
        ? `
const mongoURI = process.env.MONGO_URI! || 'mongodb://localhost:27017';

connectDB(mongoURI);
  `
        : "\n";

    return `
${fileContent.importLines.join("\n")}

${envConfig}

export const envMode = process.env.NODE_ENV?.trim() || 'DEVELOPMENT';

  const port = process.env.PORT || 3000;
  ${mongodbConfig}
  const app = express();

  ${corsConfig}
  ${answers.useLogger ? `app.use(logger);` : ""}

  ${fileContent.middlewareLines.join("\n")}
  app.get('/', (req, res) => {
     res.send('Hello, World!');
  });

  // your routes here


  app.get("*", (req, res) => {
    res.status(404).json({
      success: false,
      message: "Page not found",
    });
  });

  ${errorHandlerConfig}

  app.listen(port, () => {
    console.log(\`Server is running on port \${port}\`);
  });
`;
}
export const writeFileContent = async ({
    extension = ".js",
    projectPath,
    importLines,
    answers,
    middlewareLines,
}: FileContent & { extension: string, projectPath: string }) => {
    const getFileContents = getFileContent({ importLines, answers, middlewareLines });

    if (answers.framework === "typescript") {
        mkdirSync(`${projectPath}/src`, { recursive: true });
        writeFileSync(`${projectPath}/src/app.${extension}`, getFileContents);
        const tsconfigContent = getTsConfigContent(answers.usePathAlias);
        writeFileSync(`${projectPath}/tsconfig.json`, tsconfigContent);
    } else {
        mkdirSync(projectPath, { recursive: true });
        writeFileSync(`${projectPath}/app.${extension}`, getFileContents);
    }
}



