import { execSync } from "child_process";
import path from "path";
import fs from "fs";

let  PROMPT = path.join(process.cwd(), "utils", "randromTextgenerator.txt");
if (fs.existsSync(PROMPT)) {
  PROMPT = fs.readFileSync(PROMPT, "utf-8");
} else {
  console.warn("PROMPT file not found – continuing without prompt text");
  PROMPT = "";
}

export async function askLLM(Text) {
  const safeText = String(Text).replace(/\n/g, " ");

  const prompt = `
${PROMPT}


Respond as the medical student:
  `.trim();

  try {
    const out = execSync(
      `ollama run llama3 "${prompt.replace(/"/g, '\\"')}"`,
      { encoding: "utf-8" }
    ).trim();
    return out;
  } catch {
    return "";
  }
}

