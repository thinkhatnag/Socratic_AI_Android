import allureReporter from "@wdio/allure-reporter";
import {
  drag,
  findElement,
  isExisting,
  verify,
  verifyAndClick,
  waitForElement,
} from "../../helper/helper.js";
import {
  runOsceSession,
  runOsceSessionForChat,
} from "../../utils/osceVoice/osceVoiceTurn.js";
import { askLLM } from "../../utils/lllm.js";
import FeedBackScreen from "./feedBack.js";
import EhrScreen from "./ehr.js";
import { Preferences } from "selenium-webdriver/lib/logging.js";
import PreRecordingPage from "./preRecording.js";
import preRecording from "./preRecording.js";
class RecordingScreenPage {
  // --- Header / Navigation ---
  get backBtn() {
    return $("");
  }

  get caseDetailsBtn() {
    return $("");
  }

  // --- Top Actions ---
  get agentBtn() {
    return $("");
  }

  get chatBtn() {
    return $("");
  }

  get chatScrollView() {
    return $("");
  }

  get chatTextField() {
    return $("");
  }

  get ehrBtn() {
    return $("");
  }

  // --- Avatar Controls ---
  get recordAvatarCloseBtn() {
    return $("");
  }

  get recordAvatarShowBtn() {
    return $("");
  }
  get startRecordingBtn() {
    return $("");
  }

  // --- Case Controls ---
  get oldCartsBtn() {
    return $("");
  }

  get selectedDifferentialsBtn() {
    return $("");
  }

  get notesBtn() {
    return $("");
  }
  get notesTextEditor() {
    return $("");
  }
  get notesTextEditorEdit() {
    return $("");
  }

  get notesCloseBtn() {
    return $("");
  }

  get playBtn() {
    return $("");
  }

  get pauseBtn() {
    return $("");
  }

  get casePauseBtn() {
    return $("");
  }

  get casePlayBtn() {
    return $("");
  }

  get caseStopBtn() {
    return $("");
  }

  get addOrEditDifferentialsBtn() {
    return $("");
  }

  get cdssBtn() {
    return $("");
  }
  get cdssRefreshBtn() {
    return $("");
  }
  get sendBtn() {
    return $("");
  }

  get caseDetailsScrollView() {
    return $("");
  }
  get focusedHistoryPlayBtn() {
    return $("");
  }
  get focusedHistoryPauseBtn() {
    return $("");
  }

  // --- Alerts ---
  get backButtonAlert() {
    return $("");
  }

  get okBtn() {
    return $("");
  }

  get cancelBtn() {
    return $("");
  }
  get endStationBtn() {
    return $("");
  }
  get focusedHistoryPopUpTextField() {
    return $("");
  }

  // --- Helper Methods ---
  async enterChatText(text) {
    await verifyAndClick(this.chatTextField);
    await this.chatTextField.setValue(text);
  }
  async verifySesseccionbegin() {
    if (!(await isExisting(this.casePauseBtn))) {
      allureReporter.addIssue(`the seccission didnt started as Expected`);
      if (!(await isExisting(this.recordAvatarCloseBtn))) {
        await this.recordAvatarShowBtn.click();
      } else {
        await this.startRecordingBtn.click();
      }
    } else {
      allureReporter.addDescription(`the Seccisson had begin`);
    }
  }

  async verifyConversationType() {
    if (!(await this.recordAvatarCloseBtn)) {
      await this.recordAvatarShowBtn.click();
    } else {
      console.log("The avthar is shown");
    }
  }

  async runRecordingFlow(sessionTimeoutMs, listenMaxSec, maxSilent) {
    if (!(await isExisting(this.agentBtn))) {
      await runOsceSessionForChat(10);
    } else if (await isExisting(this.agentBtn)) {
      await runOsceSession(sessionTimeoutMs, listenMaxSec, maxSilent);
      await this.chatBtn.click();
      await runOsceSessionForChat(5);
    } else {
      console.error("Something Went Wrong");
    }
  }
  async NotesFeatures() {
    await this.casePauseBtn.click();
    await this.notesBtn.click();

    if (await this.notesTextEditor.isEnabled()) {
      allureReporter.addIssue("Notes Text Editor is editable/enabled");
    } else {
      console.log("Notes Text Editor is disabled as expected");
    }

    await this.notesCloseBtn.click();
    await this.casePlayBtn.click();
    await this.notesBtn.click();

    if (await this.notesTextEditor.isEnabled()) {
      console.log("Notes Text Editor is editable/enabled as expected");
    } else {
      allureReporter.addIssue("Notes Text Editor is not editable/disabled");
    }

    await this.notesCloseBtn.click();
  }

  async cdssFeature() {
    await this.casePauseBtn.click();
    await this.cdssBtn.click();

    if (await this.cdssRefreshBtn.isEnabled()) {
      allureReporter.addIssue("CDSS Refresh Button is enabled");
    } else {
      console.log("CDSS Refresh Button is disabled as expected");
    }

    await this.notesCloseBtn.click();
    await this.casePlayBtn.click();
    await this.cdssBtn.click();

    if (await this.cdssRefreshBtn.isEnabled()) {
      console.log("CDSS Refresh Button is enabled as expected");
    } else {
      allureReporter.addIssue("CDSS Refresh Button is not enabled");
    }

    await this.notesCloseBtn.click();
  }

  async ehrFeature() {
    await this.casePauseBtn.click();
    await this.ehrBtn.click();

    if (await EhrScreen.currentEncounterTextEditer.isEnabled()) {
      allureReporter.addIssue("EHR Text Field is enabled");
    } else {
      console.log("EHR Text Field is disabled as expected");
    }

    await EhrScreen.closeBtn.click();
    await this.casePlayBtn.click();
    await this.ehrBtn.click();

    if (await EhrScreen.currentEncounterTextEditer.isEnabled()) {
      console.log("EHR Text Field is enabled as expected");
    } else {
      allureReporter.addIssue("EHR Text Field is not enabled");
    }

    await EhrScreen.closeBtn.click();
  }

  async startConversation(
    sessionTimeoutMs = 10000,
    listenMaxSec = 10000,
    maxSilent = 5,
    scrollableElementName = FeedBackScreen.stationScrollView
  ) {
    await this.runRecordingFlow(sessionTimeoutMs, listenMaxSec, maxSilent);
    const count = await FeedBackScreen.getStationList(scrollableElementName);
    if (count === 1) {
      return;
    }
    for (let i = 0; i < count - 1; i++) {
      if (await isExisting(FeedBackScreen.nextStationBtn)) {
        await FeedBackScreen.nextStationBtn.click();
        if (await isExisting(PreRecordingPage.viewEhrBtn)) {
          allureReporter.addIssue(
            "Here Instead of Redirecting to the Recording screen when we click the Next station/next case it is redirected to Pre Recording screen"
          );
          await findElement(
            "up",
            PreRecordingPage.continueCaseBtn,
            PreRecordingPage.preRecordingScreenScrollView
          );
          await preRecording.continueCaseBtn.click();
        } else if (await isExisting(this.recordAvatarShowBtn)) {
          await this.recordAvatarShowBtn.click();
          if (await isExisting(this.startRecordingBtn)) {
            allureReporter.addIssue(
              "when we click start case/continue case in preRecording screen the conversation should start automatically but there it is not starteed yet"
            );
            await this.startRecordingBtn.click();
          } else {
            console.log("The recording is started as expected");
          }
        }
      } else if (await isExisting(FeedBackScreen.nextCaseBtn)) {
        await FeedBackScreen.nextCaseBtn.click();
        if (await isExisting(PreRecordingPage.viewEhrBtn)) {
          allureReporter.addIssue(
            "Here Instead of Redirecting to the Recording screen when we click the Next station/next case it is redirected to Pre Recording screen"
          );
          await findElement(
            "up",
            PreRecordingPage.continueCaseBtn,
            PreRecordingPage.preRecordingScreenScrollView
          );
          await preRecording.continueCaseBtn.click();
        } else if (await isExisting(this.recordAvatarShowBtn)) {
          await this.recordAvatarShowBtn.click();
          if (await isExisting(this.startRecordingBtn)) {
            allureReporter.addIssue(
              "when we click start case/continue case in preRecording screen the conversation should start automatically but there it is not starteed yet"
            );
            await this.startRecordingBtn.click();
          } else {
            console.log("The recording is started as expected");
          }
        }
      }
      await this.runRecordingFlow(sessionTimeoutMs, listenMaxSec, maxSilent);
    }
  }

  async notes() {
    await this.caseDetailsBtn.click();
    await this.caseDetailsScrollView.getText();
    await isExisting(this.notesBtn);
    await this.notesBtn.click();
    const input = await this.caseDetailsScrollView.getText();
    const txt = await askLLM(input);
    await this.notesTextEditor.setValue(txt);
    await this.notesCloseBtn.click();
    await browser.pause(5000);
    await this.notesBtn.click();
    const copiedTxt = await this.notesTextEditor.getText();
    if (copiedTxt == txt) {
      console.log("The text we passed is all saved , there is no loss of data");
    } else {
      allureReporter.addIssue(
        "The data we Entered in notes is Missing/no data is there in the notes"
      );
    }
  }
  async FeedBack() {
    if (await isExisting(this.feedBackThumbsUpBtn)) {
      await this.feedBackThumbsUpBtn.click();
      const txt = await this.feedBackTextField.setValue(
        "The FeedBack is given as Thumbs Up"
      );
      const txt2 = await this.feedBackTextField.getText();
      if (txt == txt2) {
        console.log(
          "The FeedBack Text Field is working as Expected with Thumbs Up option"
        );
      } else {
        allureReporter.addIssue(
          "The FeedBack Text Field is not working as Expected with Thumbs Up option"
        );
      }
      await this.submitFeedBackBtn.click();
    }
  }

  async endStationScenario(time) {
    await this.caseStopBtn.click();
    if (await isExisting(this.focusedHistoryPopUpTextField)) {
      await this.focusedHistoryPauseBtn.click();
      if (await this.focusedHistoryPopUpTextField.isEnabled()) {
        allureReporter.addIssue("Focused History Pop Up Text Field is enabled");
      } else {
        console.log(
          "Focused History Pop Up Text Field is disabled as expected"
        );
      }
      await this.focusedHistoryPlayBtn.click();
      if (await this.focusedHistoryPopUpTextField.isEnabled()) {
        console.log("Focused History Pop Up Text Field is enabled as expected");
        const enteredTxt = await this.focusedHistoryPopUpTextField.setValue(
          "Text Entered to Evaluate the Text field is workiing according to as Expected"
        );
        await this.cancelBtn.click();
        await this.casePauseBtn.click();
        await this.caseStopBtn.click();
        if (await isExisting(this.focusedHistoryPlayBtn)) {
          console.log(
            "The Focused History Play Button is existing as expected"
          );
          const txt = await this.focusedHistoryPopUpTextField.getText();
          if (txt == enteredTxt) {
            console.log("the text field is Working as Expected ");
          } else {
            allureReporter.addIssue(
              "the Focused Histoey Enstation Text Field is Not Working as Expoected"
            );
          }
        }
      } else {
        allureReporter.addIssue(
          "Focused History Pop Up Text Field is disabled"
        );
      }
    }
    await this.cancelBtn.click();
    await isExisting(this.ehrBtn);
    await runOsceSession(time);
    await runOsceSessionForChat();
    await this.caseStopBtn.click();

    await this.FeedBack();
    await this.endStationBtn.click();
  }
}
export default new RecordingScreenPage();
