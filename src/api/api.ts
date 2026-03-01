import axios from "axios";

const NPM_REGISTRY = "https://registry.npmjs.org";

export type DependencyVersion = { name: string; version: string };

/**
 * Fetches the latest published version of a package from the npm registry.
 * @throws Error if the request fails or response is invalid.
 */
export const getLatestVersion = async (
  packageName: string
): Promise<DependencyVersion> => {
  try {
    const { data } = await axios.get<{ version: string }>(
      `${NPM_REGISTRY}/${packageName}/latest`,
      { timeout: 5000 }
    );
    const version = data?.version;
    if (typeof version !== "string" || !version) {
      throw new Error(`Invalid response from registry for ${packageName}`);
    }
    return { name: packageName, version };
  } catch (err) {
    const message = axios.isAxiosError(err)
      ? err.message
      : err instanceof Error
        ? err.message
        : "Unknown error";
    throw new Error(`Failed to get latest version of ${packageName}: ${message}`);
  }
};
