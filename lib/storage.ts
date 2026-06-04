import { File, Paths } from "expo-file-system";

export interface ReadingProgress {
  book_id: number;
  narration_id: number;
}

function getFile(): File {
  return new File(Paths.document, "reading-progress.json");
}

export async function saveProgress(data: ReadingProgress): Promise<void> {
  try {
    const file = getFile();
    if (!file.exists) file.create({ overwrite: true });
    file.write(JSON.stringify(data));
  } catch (error) {
    console.error("Failed to save reading progress:", error);
  }
}

export async function loadProgress(): Promise<ReadingProgress | null> {
  try {
    const text = await getFile().text();
    return text ? JSON.parse(text) : null;
  } catch {
    return null;
  }
}
