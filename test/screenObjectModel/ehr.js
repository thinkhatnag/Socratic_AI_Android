import AllureReporter from "@wdio/allure-reporter";
import { swipe, verifyAndClick } from "../../helper/helper";
import { askLLM } from "../../utils/lllm";
import RecordingScreenPage from "./recordingScreen.js";

class EHRScreen {
  // --- EHR Screen Elements ---
  get currentEncounterBtn() {
    return $();
  }
  get currentEncounterTextEditer() {
    return $();
  }

  get pastEncounterBtn() {
    return $();
  }

  get closeBtn() {
    return $();
  }

  get soapNoteScrollView() {
    return $();
  }

  async handelEHRScreen() {
    await RecordingScreenPage.ehrBtn.click();
    await this.pastEncounterBtn.click();
    const previousEnconterReference = await this.soapNoteScrollView.getText();
    const txt = await askLLM(previousEnconterReference);
    await this.currentEncounterBtn.click();
    await this.currentEncounterTextEditer.setValue("txt");
    await this.closeBtn.click();
    await driver.pause(5000);
    await RecordingScreenPage.ehrBtn.click();
    const copiedTxt = await this.currentEncounterTextEditer.getText();
    if (copiedTxt == txt) {
      console.log("The text we enterd in the thhe editor is saved");
      console.log(txt);
      console.log(copiedTxt);
    } else {
      console.log("The text we enterd in the the editor is not saved");
      AllureReporter.addIssue(
        "The text we edited in theEhrScreenawait EhrScreen Edit field is missmatching/ not displayed"
      );
    }
  }
}

export default new EHRScreen();
