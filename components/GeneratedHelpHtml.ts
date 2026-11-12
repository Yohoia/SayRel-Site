import { readFile } from "node:fs/promises";
import path from "node:path";

const readGenerated = async (name: string) =>
  readFile(path.join(process.cwd(), "components", name), "utf8");

export const installationAndSetupHtml = await readGenerated(
  "generated-installation-and-setup.html",
);
export const quickstartHtml = await readGenerated("generated-quickstart.html");
export const releaseNotesHtml = await readGenerated(
  "generated-release-notes.html",
);
