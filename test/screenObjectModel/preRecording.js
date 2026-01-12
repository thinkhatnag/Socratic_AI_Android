import {
  findElement,
  verify,
  verifyAndClick,
  dataScanning,
} from "../../helper/helper.js";
class PreRecordingPage {
  // --- Direct getters with selectors ---
  get backBtn() {
    return $("");
  }
  get viewEhrBtn() {
    return $("");
  }
  get preRecordingScreenScrollView() {
    return $("");
  }
  get vitalSignsText() {
    return $("");
  }
  get vitalSignsScrollView() {
    return $("");
  }
  get caseDetailsText() {
    return $("");
  }
  get caseDetailsScrollView() {
    return $("");
  }
  get caseContextBtn() {
    return $("");
  }
  get stationTaskText() {
    return $("");
  }
  get stationTaskScrollView() {
    return $("");
  }
  get caseContextScrollView() {
    return $("");
  }
  get continueBtn() {
    return $("");
  }
  get continueCaseBtn() {
    return $("");
  }
  get startCaseBtn() {
    return $("");
  }
  get retakeBtn() {
    return $("");
  }
  get viewResult() {
    return $("");
  }
  // --Helper Functions --
  async scrollVerification() {
    await findElement(
      "up",
      this.caseDetailsText,
      this.preRecordingScreenScrollView
    );
    await verify(this.caseDetailsText);
    await dataScanning(this.caseDetailsScrollView);
    await findElement(
      "down",
      this.stationTaskText,
      this.preRecordingScreenScrollView
    );
    await verify(this.stationTaskText);
    await findElement(
      "up",
      this.startCaseBtn,
      this.preRecordingScreenScrollView
    );
  }
  async handelCaseContext() {
    if (!(await this.caseContextBtn.isDisplayed())) {
      await dataScanning(this.stationTaskScrollView);
      await verifyAndClick(this.startCaseBtn);
    } else {
      await verifyAndClick(this.startCaseBtn);
      await dataScanning(this.caseContextScrollView);
      await verifyAndClick(this.continueBtn);
    }
  }
  async vieewEhr() {
    await verifyAndClick(this.viewEhrBtn);
  }
}
export default new PreRecordingPage();
