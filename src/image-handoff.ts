import {
  Clipboard,
  getPreferenceValues,
  showHUD,
  showToast,
  Toast,
} from "@raycast/api";
import { readdir, stat } from "node:fs/promises";
import path from "node:path";

type Preferences = {
  imageDirectory: string;
};

const IMAGE_EXTENSIONS = new Set([
  ".avif",
  ".bmp",
  ".gif",
  ".heic",
  ".heif",
  ".jpeg",
  ".jpg",
  ".png",
  ".tif",
  ".tiff",
  ".webp",
]);

type ImageCandidate = {
  filePath: string;
  mtimeMs: number;
};

export default async function command() {
  const { imageDirectory } = getPreferenceValues<Preferences>();
  const directory = path.resolve(imageDirectory.trim());

  try {
    const latestImage = await findLatestImage(directory);

    if (!latestImage) {
      await showToast({
        style: Toast.Style.Failure,
        title: "No images found",
        message: directory,
      });
      return;
    }

    await Clipboard.copy(latestImage.filePath);
    await showHUD(`Copied ${path.basename(latestImage.filePath)}`);
  } catch (error) {
    await showToast({
      style: Toast.Style.Failure,
      title: "Failed to copy latest image path",
      message: error instanceof Error ? error.message : String(error),
    });
  }
}

async function findLatestImage(
  directory: string,
): Promise<ImageCandidate | undefined> {
  const entries = await readdir(directory, { withFileTypes: true });
  const candidates = await Promise.all(
    entries
      .filter(
        (entry) =>
          entry.isFile() &&
          IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase()),
      )
      .map(async (entry): Promise<ImageCandidate> => {
        const filePath = path.join(directory, entry.name);
        const fileStat = await stat(filePath);

        return {
          filePath,
          mtimeMs: fileStat.mtimeMs,
        };
      }),
  );

  return candidates.reduce<ImageCandidate | undefined>((latest, candidate) => {
    if (!latest || candidate.mtimeMs > latest.mtimeMs) {
      return candidate;
    }

    return latest;
  }, undefined);
}
