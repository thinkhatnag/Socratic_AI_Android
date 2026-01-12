import {
  restart,
  verify,
  verifyAndClick,
  swipe,
  ElementVisible,
  findElement,
  isExisting,
} from "../../helper/helper.js";
import allureReporter from "@wdio/allure-reporter";
import BottomsheetScreen from "./bottomsheet.js";
import RecordingScreenPage from "./recordingScreen.js";
import PreRecordingPage from "./preRecording.js";
import BottomSheetScreen from "./bottomsheet.js";
import PracticeModeScreen from "./practiseMode.js";

class DashBoardPage {
  // --- Sidebar ---
  get hamburger() {
    return $();
  }
  get profileAvatar() {
    return $();
  }
  get dashBoard() {
    return $();
  }
  get mainScroll() {
    return $();
  }

  // --- Dashboard Cards ---
  get dashboardCardName() {
    return $();
  }
  get phone() {
    return $();
  }
  get callerOption() {
    return $();
  }
  get suppotMailOptionBtn() {
    return $();
  }

  // --- Logout ---
  get logoutBtn() {
    return $();
  }
  get logOutConfirmationText() {
    return $();
  }
  get ok() {
    return $();
  }
  get signOutCancel() {
    return $();
  }
  get signOutPopUpClose() {
    return $();
  }
  get dashBoardClose() {
    return $();
  }

  // --- Test Cases ---
  get startRandomCaseBtn() {
    return $();
  }
  get recommendedTestCasesScroll() {
    return $();
  }
  get startTest() {
    return $();
  }
  get fullCaseScroll() {
    return $();
  }
  get fullCaseViewMore() {
    return $();
  }
  get fullCasePlayBtn() {
    return $();
  }
  get physicalDiagnosisScroll() {
    return $();
  }
  get physicalDiagnosisViewMore() {
    return $();
  }
  get physicalDiagnosisPlayBtn() {
    return $();
  }
  get singleStationScroll() {
    return $();
  }
  get singleStationViewMore() {
    return $();
  }
  get singleStationPlayBtn() {
    return $();
  }

  //--Bottom sheet--
  get bottomSheet() {
    return $();
  }

  // --- TrainUp ---
  get practiseBtn() {
    return $();
  }

  // --- Async methods (unchanged) ---
  async callerOptionVerification() {
    await verifyAndClick(this.hamburger);
    await verifyAndClick(this.phone);
    await verify(this.callerOption);
    const phoneBundleId = "com.apple.Numbers";
    const appState = await driver.execute("mobile: queryAppState", {
      bundleId: phoneBundleId,
    });
    if (appState !== 4) {
      allureReporter.addDescription(
        "Call connection failed because no SIM card is present in the device."
      );

      throw new Error(
        `Phone (${phoneBundleId}) is not active. Current app state: ${appState}`
      );
    }

    allureReporter.addDescription("phone is active");
    console.log("phone is active");
    await driver.pause(5000);
    await driver.activateApp(process.env.BUNDLE_ID);
    await restart();
  }

  async supportMailVerification() {
    await verifyAndClick(this.hamburger);
    await verifyAndClick(this.suppotMailOptionBtn);
    const gmailBundleId = "com.google.Gmail";
    const gmailAppState = await driver.execute("mobile: queryAppState", {
      bundleId: gmailBundleId,
    });
    if (gmailAppState !== 4) {
      throw new Error(
        `Gmail (${gmailBundleId}) is not active. Current app state: ${gmailAppState}`
      );
    }
    console.log("Gmail is active");
    await driver.activateApp(process.env.BUNDLE_ID);
    await restart();
  }

  async logoutFunctinality() {
    await this.hamburger.click();
    await this.logout.click();
    await isExisting(this.logOutConfirmationText);
    await isExisting(this.signOutCancel);
    await this.ok.click();
  }

  async dashBoardFlow() {
    await verify(this.startRandomCaseBtn);
    await swipe("left", this.recommendedTestCasesScroll);
    await swipe("right", this.recommendedTestCasesScroll);
    await swipe("left", this.fullCaseScroll);
    await swipe("right", this.fullCaseScroll);
    await swipe("left", this.physicalDiagnosisScroll);
    await swipe("right", this.physicalDiagnosisScroll);
    await swipe("up", this.mainScroll);
    await swipe("left", this.singleStationScroll);
    await swipe("right", this.singleStationScroll);
    await swipe("down", this.mainScroll);
    await swipe("down", this.mainScroll);
  }

  async selctRandomCase() {
    await verifyAndClick(this.startRandomCaseBtn);
  }

  async selectRandomCase() {
    await verifyAndClick(this.startTest);
  }

  async selectOption() {
    let newcase = await this.startcaseBtn.isDisplayed;
  }

  get fullCaseElements() {
    const el = [$(), $(), $(), $(), $()];
    return el;
  }

  get physicalDiagnosisElemants() {
    const el = [$(), $()];
    return el;
  }

  async startFullCase() {
    await verifyAndClick(this.fullCasePlayBtn);
    await verifyAndClick(this.bottomSheet);
    await ElementVisible(this.fullCaseElements);
    await BottomsheetScreen.handleCase();
  }

  async startPD() {
    await verifyAndClick(this.physicalDiagnosisPlayBtn);
    await verifyAndClick(this.bottomSheet);
    await ElementVisible(this.physicalDiagnosisElemants);
    await BottomsheetScreen.handleCase();
  }

  async startSingleStation() {
    await swipe("up", this.mainScroll);
    await verifyAndClick(this.singleStationPlayBtn);
  }

  // -----------------------------------------------------Flows-----------------------------------------------------------
  // -----------------------------------------------------
  async RecomendadCase(conversationTime) {
    await this.startTest.click();
    await findElement(
      "up",
      PreRecordingPage.startCaseBtn,
      PreRecordingPage.preRecordingScreenScrollView
    );
    await verifyAndClick(PreRecordingPage.startCaseBtn);
    await PreRecordingPage.handelCaseContext();
    await RecordingScreenPage.verifySesseccionbegin();
    await RecordingScreenPage.verifyConversationType();
    await RecordingScreenPage.startConversation(conversationTime);
  }

  async playRandomCase(conversationTime) {
    await verifyAndClick(this.startRandomCaseBtn);
    await findElement(
      "up",
      PreRecordingPage.startCaseBtn,
      PreRecordingPage.preRecordingScreenScrollView
    );
    await verifyAndClick(PreRecordingPage.startCaseBtn);
    await PreRecordingPage.handelCaseContext();
    await RecordingScreenPage.verifySesseccionbegin();
    await RecordingScreenPage.verifyConversationType();
    await RecordingScreenPage.startConversation(conversationTime);
  }

  async playFullCase(time) {
    await this.fullCasePlayBtn.click();
    await BottomSheetScreen.handleCase();
    await findElement(
      "up",
      PreRecordingPage.startCaseBtn,
      PreRecordingPage.preRecordingScreenScrollView
    );
    await PreRecordingPage.startCaseBtn.click();
    await PreRecordingPage.handelCaseContext();
    await RecordingScreenPage.verifySesseccionbegin();
    await RecordingScreenPage.verifyConversationType();
    await RecordingScreenPage.startConversation(time);
  }

  async playPdCase(time) {
    await this.physicalDiagnosisPlayBtn.click();
    await BottomSheetScreen.handleCase();
    await findElement(
      "up",
      PreRecordingPage.startCaseBtn,
      PreRecordingPage.preRecordingScreenScrollView
    );
    await PreRecordingPage.startCaseBtn.click();
    await PreRecordingPage.handelCaseContext();
    await RecordingScreenPage.verifySesseccionbegin();
    await RecordingScreenPage.verifyConversationType();
    await RecordingScreenPage.startConversation(time);
  }

  async playSingleStationCase(time) {
    await this.practiseBtn.click();
    await PracticeModeScreen.selectSingleStation();
    await PracticeModeScreen.selectRandomStation();
    await PracticeModeScreen.playBtn.click();
    await findElement(
      "up",
      PreRecordingPage.startCaseBtn,
      PreRecordingPage.preRecordingScreenScrollView
    );
    await PreRecordingPage.startCaseBtn.click();
    await PreRecordingPage.handelCaseContext();
    await RecordingScreenPage.verifySesseccionbegin();
    await RecordingScreenPage.verifyConversationType();
    await RecordingScreenPage.startConversation(time);
  }
}

export default new DashBoardPage();
