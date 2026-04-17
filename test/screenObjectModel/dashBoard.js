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
import PracticeModeScreen from "./practiseMode.js";

class DashBoardPage {
  // --- Sidebar ---
  get hamburger() {
    return $(
      `//androidx.compose.ui.platform.ComposeView/android.view.View/android.view.View[1]/android.view.View[1]/android.view.View/android.view.View/android.view.View[1]/android.view.View[1]`,
    );
  }
  get notificatonAlertMsg() {
    return $(
      `android=new UiSelector().resourceId("com.android.permissioncontroller:id/permission_message")`,
    );
  }
  get notificationsAllowBtn() {
    return $(
      `android=new UiSelector().resourceId("com.android.permissioncontroller:id/permission_allow_button")`,
    );
  }

  get mainScroll() {
    return $(`android=new UiSelector().className("android.widget.ScrollView")`);
  }

  get callerOption() {
    return $(`android=//android.widget.TextView[@text="+1 (516) 550-7579"]`);
  }
  get suppotMailOptionBtn() {
    return $(`android=new UiSelector().text("support@formd.ai")`);
  }

  // --- Logout ---
  get logoutBtn() {
    return $(`android=new UiSelector().text("Logout")`);
  }
  get logOutConfirmationText() {
    return $(
      `android=new UiSelector().text("Are you sure you want to Sign Out?")`,
    );
  }
  get ok() {
    return $(`android=new UiSelector().text("Ok")`);
  }
  get signOutCancel() {
    return $(`android=new UiSelector().text("Cancel")`);
  }
  get signOutPopUpClose() {
    return $(`android=new UiSelector().text("X")`);
  }
  async dismissHamburgerMenu() {
    const ismenuclosee = await $(
      `android=new UiSelector().description("Close navigation menu")`,
    );
    if (await ismenuclosee.isExisting()) {
      await ismenuclosee.click();
    } else {
      console.log("Hamburger menu is already closed");
    }
  }
  // --- Test Cases ---
  get startRandomCaseBtn() {
    return $(`android=new UiSelector().text("START A RANDOM CASE")`);
  }
  get recommendedTestCasesScroll() {
    return $(
      `//androidx.compose.ui.platform.ComposeView/android.view.View/android.view.View[1]/android.view.View[1]/android.view.View/android.view.View/android.view.View[2]/android.view.View[1]/android.view.View[4]`,
    );
  }
  get startTest() {
    return $(`android=new UiSelector().text("Start Test")`);
  }
  get fullCaseScroll() {
    return $(
      `//androidx.compose.ui.platform.ComposeView/android.view.View/android.view.View[1]/android.view.View[1]/android.view.View/android.view.View/android.view.View[2]/android.view.View[1]/android.view.View[6]`,
    );
  }
  get fullCaseViewMore() {
    return $(`(//android.widget.TextView[@text="View More"])[1]`);
  }
  get fullCasePlayBtn() {
    return $(
      `//androidx.compose.ui.platform.ComposeView/android.view.View/android.view.View[1]/android.view.View[1]/android.view.View/android.view.View/android.view.View[2]/android.view.View[1]/android.view.View[6]/android.view.View[1]/android.view.View[5]/android.widget.Button`,
    );
  }
  get physicalDiagnosisScroll() {
    return $(
      `//androidx.compose.ui.platform.ComposeView/android.view.View/android.view.View[1]/android.view.View[1]/android.view.View/android.view.View/android.view.View[2]/android.view.View[1]/android.view.View[8]`,
    );
  }
  get physicalDiagnosisViewMore() {
    return $(`(//android.widget.TextView[@text="View More"])[2]`);
  }
  get physicalDiagnosisPlayBtn() {
    return $(
      `//androidx.compose.ui.platform.ComposeView/android.view.View/android.view.View[1]/android.view.View[1]/android.view.View/android.view.View/android.view.View[2]/android.view.View[1]/android.view.View[8]/android.view.View[1]/android.view.View[5]/android.widget.Button`,
    );
  }
  get singleStationScroll() {
    return $(
      `//androidx.compose.ui.platform.ComposeView/android.view.View/android.view.View[1]/android.view.View[1]/android.view.View/android.view.View/android.view.View[2]/android.view.View[1]/android.view.View[10]`,
    );
  }
  get singleStationPlayBtn() {
    return $(`~Navigate`);
  }
  get loginSuccessfulText() {
    return $(`android=new UiSelector().text("Login Successful")`);
  }

  // --- TrainUp ---
  get practiseBtn() {
    return $(
      `//androidx.compose.ui.platform.ComposeView/android.view.View/android.view.View[1]/android.view.View[2]/android.view.View[2]/android.view.View`,
    );
  }
  get currentPlanBtn() {
    return $(`android=new UiSelector().text("Current Plan")`);
  }
  async getAvailableCredits() {
    await this.currentPlanBtn.click();
    const creditsElement = await $(
      '//android.widget.TextView[@text="Total Available AI Credits"]/following-sibling::android.widget.TextView',
    );

    await creditsElement.waitForDisplayed({ timeout: 5000 });

    const creditsText = await creditsElement.getText();
    const credits = parseInt(creditsText, 10);

    console.log("Available Credits:", credits);

    return credits;
  }

  // --- Async methods (unchanged) ---
  async callerOptionVerification() {
    await verifyAndClick(this.hamburger);
    await verifyAndClick(this.callerOption);
    const phoneBundleId = "com.google.android.dialer";
    const Package = await driver.getCurrentPackage();
    if (Package !== phonePackage) {
      throw new Error(
        `phone app (${phonePackage}) is not active. Current package: ${Package}`,
      );
    }
    console.log("phone is active");
    await driver.pause(5000);
    await driver.activateApp(process.env.BUNDLE_ID);
    await restart();
  }

  async supportMailVerification() {
    await verifyAndClick(this.hamburger);
    await verifyAndClick(this.suppotMailOptionBtn);
    const gmailBundleId = "com.google.android.gm";
    const gmailCurrentPackage = await driver.getCurrentPackage();
    if (gmailCurrentPackage !== gmailPackage) {
      await driver.pause(5000);

      throw new Error(
        `Gmail (${gmailPackage}) is not active. Current package: ${gmailCurrentPackage}`,
      );
    }
    console.log("Gmail is active");
    await driver.activateApp(process.env.BUNDLE_ID);
    await restart();
  }

  async logoutFunctinality() {
    await this.hamburger.click();
    await this.logoutBtn.click();
    await isExisting(this.logOutConfirmationText);
    await isExisting(this.signOutCancel);
    await this.ok.click();
  }

  async RecomendadCase(conversationTime) {
    await this.startTest.click();
    await findElement(
      "up",
      PreRecordingPage.stationTaskText,
      PreRecordingPage.preRecordingScreenScrollView,
    );
    await verifyAndClick(PreRecordingPage.startCaseBtn);
    await PreRecordingPage.handelCaseContext();
    await RecordingScreenPage.verifySesseccionbegin();
    await RecordingScreenPage.verifyConversationType();
    await RecordingScreenPage.startConversation(conversationTime);
  }

  async playRandomCase(timeout = 120000) {
    await verifyAndClick(this.startRandomCaseBtn);
    await BottomsheetScreen.handleCase();
    await waitForElement(PreRecordingPage.vitalSignsText);
    const {
      stationCount,
      stationData,
      caseDetails,
      caseContext,
      caseContextDisplayed,
    } = await PreRecordingPage.getData();
    if (!stationCount || stationCount === 0) {
      console.error("playRandomCase: 0 stations. Aborting.");
      allureReporter.addIssue(
        "Station data could not be retrieved — case aborted",
      );
      return;
    }
    await PreRecordingPage.handlstartCase(caseContextDisplayed);
    await RecordingScreenPage.verifySesseccionbegin();
    await RecordingScreenPage.verifyConversationType();
    await RecordingScreenPage.startConversation(
      stationCount,
      stationData,
      caseDetails,
      caseContext,
      timeout,
    );
    return stationCount;
  }

  async playFullCase(time) {
    await this.fullCasePlayBtn.click();
    await BottomSheetScreen.handleCase();
    await findElement(
      "up",
      PreRecordingPage.stationTaskText,
      PreRecordingPage.preRecordingScreenScrollView,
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
      PreRecordingPage.stationTaskText,
      PreRecordingPage.preRecordingScreenScrollView,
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
      PreRecordingPage.stationTaskText,
      PreRecordingPage.preRecordingScreenScrollView,
    );
    await PreRecordingPage.startCaseBtn.click();
    await PreRecordingPage.handelCaseContext();
    await RecordingScreenPage.verifySesseccionbegin();
    await RecordingScreenPage.verifyConversationType();
    await RecordingScreenPage.startConversation(time);
  }
}

export default new DashBoardPage();
