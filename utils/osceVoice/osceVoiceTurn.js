import { execSync } from "child_process";
import path from "path";
import fs from "fs";
import allureReporter from "@wdio/allure-reporter";
import {
  isExisting,
  verifyAndClick,
  verify,
  drag,
} from "../../helper/helper.js";
import RecordingPageScreen from "../../test/screenObjectModel/recordingScreen.js";

const WHISPER_BIN = "/opt/homebrew/bin/whisper-cli";
const PROMPT_FILE = path.join(process.cwd(), "utils", "promt.txt");
const AUDIO_DIR = process.cwd();
const THREE_DAYS_MS = 1 * 24 * 60 * 60 * 1000;

let OSCE_PROMPT = "";
let history = "";

if (fs.existsSync(PROMPT_FILE)) {
  OSCE_PROMPT = fs.readFileSync(PROMPT_FILE, "utf-8");
} else {
  console.warn("PROMPT file not found – continuing without prompt text");
  OSCE_PROMPT = "";
}

if (!fs.existsSync(WHISPER_BIN)) {
  console.warn("WARNING: Whisper binary not found at:", WHISPER_BIN);
}

const speak = (text) => execSync(`say "${String(text).replace(/"/g, '\\"')}"`);

const wait = (ms) => new Promise((res) => setTimeout(res, ms));

function getAudioPath() {
  return path.join(process.cwd(), `test_${Date.now()}.wav`);
}

function record(maxSec = 10) {
  const audioPath = getAudioPath();
  console.log(`Recording for ${maxSec}s -> ${audioPath}`);
  execSync(`rec -q "${audioPath}" trim 0 ${maxSec}`);
  return audioPath;
}

function stt(file, model = "ggml-base.en.bin") {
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

async function askLLM(patientText) {
  const safeText = String(patientText).replace(/\n/g, " ");
  history += `\nPatient: ${safeText}`;

  const prompt = `
${OSCE_PROMPT}

Conversation so far:
${history}
Respond as the medical student:
  `.trim();

  try {
    const out = execSync(`ollama run llama3 "${prompt.replace(/"/g, '\\"')}"`, {
      encoding: "utf-8",
    }).trim();
    history += `\nDoctor: ${out}`;
    return out;
  } catch {
    return "";
  }
}

export async function runOsceSession(
  sessionTimeoutMs,
  listenMaxSec = 10,
  maxSilent = 3
) {
  history = "";
  const start = Date.now();
  let silentCount = 0;
  let doctorResponses = 0;
  let sttFailureCount = 0;
  const STT_FAILURE_THRESHOLD = 3;

  while (Date.now() - start < sessionTimeoutMs) {
    const file = record(listenMaxSec);
    const spoken = stt(file);

    if (!spoken || spoken.trim() === "") {
      silentCount++;
      sttFailureCount++;
      console.log(
        `No audio detected (${silentCount}/${maxSilent}) | STT failures: ${sttFailureCount}/${STT_FAILURE_THRESHOLD}`
      );

      if (silentCount >= maxSilent) {
        const msg =
          "Patient remained silent for max allowed turns, marking session as failed";
        speak("Since there is no response, I will end the examination now.");
        console.log(msg);
        allureReporter.addIssue(msg);
        return { status: "FAIL", reason: "SILENT_MAX" };
      }

      if (silentCount === 1)
        speak("I could not hear you. Could you please repeat that?");
      if (silentCount === 2)
        speak("Are you still there? I need to hear you to continue.");

      continue;
    }
    silentCount = 0;
    sttFailureCount = 0;

    const doctor = askLLM(spoken);
    doctorResponses++;
    if (doctor) speak(doctor);

    await wait(1500);
  }

  if (doctorResponses === 0) {
    const msg = "No LLM output was generated during the session";
    console.log(msg);
    allureReporter.addIssue(msg);
    return { status: "FAIL", reason: "NO_DOCTOR_OUTPUT" };
  }
  return { status: "PASS", turns: doctorResponses };
}

async function getAllTexts() {
  const cells = await $$("//XCUIElementTypeCell");

  const allTexts = [];

  for (const cell of cells) {
    const scrollViews = await cell.$$("XCUIElementTypeScrollView");

    for (const scroll of scrollViews) {
      const textElements = await scroll.$$("XCUIElementTypeStaticText");

      for (const elem of textElements) {
        const text = (await elem.getText()).trim();
        if (text) allTexts.push(text);
      }
    }
  }

  return allTexts;
}

async function getNewPatientMessage(chatHistory) {
  let uiTexts = await getAllTexts();

  for (let i = uiTexts.length - 1; i >= 0; i--) {
    const t = uiTexts[i];
    if (!chatHistory.includes(t)) {
      return t;
    }
  }

  return null;
}

export async function runOsceSessionForChat(turns = 5) {
  history = "";
  let chatHistory = [];
  if (await isExisting(RecordingPageScreen.agentBtn)) {
    await RecordingPageScreen.chatBtn.click();
  } else {
    console.log("The case is already in the chatOption");
  }
  await isExisting(RecordingPageScreen.sendBtn);
  for (let i = 0; i < turns; i++) {
    await browser.pause(2000);
    const patientMsg = await getNewPatientMessage(chatHistory);
    chatHistory.push(patientMsg);
    const doctorMsg = await askLLM(patientMsg);
    chatHistory.push(doctorMsg);
    await RecordingPageScreen.chatTextField.setValue(doctorMsg);
    if (!(await isExisting(RecordingPageScreen.sendBtn))) {
      await drag(RecordingPageScreen.cdssBtn);
    }
    await RecordingPageScreen.sendBtn.click();
  }
  chatHistory = [];
  history = "";
}
