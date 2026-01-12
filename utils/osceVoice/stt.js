import { execSync } from "child_process";
import path from "path";
import fs from "fs";

const WHISPER_BIN = "/opt/homebrew/bin/whisper-cli";
const AUDIO_DIR = process.cwd();
const THREE_DAYS_MS = 1 * 24 * 60 * 60 * 1000;

export function getAudioPath() {
  return path.join(process.cwd(), `test_${Date.now()}.wav`);
}

export function record(maxSec = 10) {
  const audioPath = getAudioPath();
  console.log(`Recording for ${maxSec}s -> ${audioPath}`);
  execSync(`rec -q "${audioPath}" trim 0 ${maxSec}`);
  return audioPath;
}

export function stt(file, model = "ggml-base.en.bin") {
  try {
    return execSync(
      `${WHISPER_BIN} -m "${model}" -f "${path.resolve(file)}" -nt`,
      { encoding: "utf-8" }
    ).trim();
  } catch (err) {
    console.warn("STT failed:", err?.message);
    return "";
  }
}
fs.readdir(AUDIO_DIR, (err, files) => {
  if (err) return console.error("Failed to read audio directory:", err);
  files.forEach((file) => {
    if (file.endsWith(".wav")) {
      const filePath = path.join(AUDIO_DIR, file);
      fs.stat(filePath, (err, stats) => {
        if (err) return;
        const fileAge = Date.now() - stats.mtimeMs;
        if (fileAge > THREE_DAYS_MS) {
          fs.unlink(filePath, (err) => {
            if (!err) console.log("Deleted old audio file:", filePath);
          });
        }
      });
    }
  });
});
