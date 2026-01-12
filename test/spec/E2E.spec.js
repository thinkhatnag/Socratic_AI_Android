import allureReporter from "@wdio/allure-reporter";
import {
  validate,
  verifyAndClick,
  swipe,
  findElement,
  waitForElement,
  isExisting,
} from "../../helper/helper.js";
import DashBoardPage from "../screenObjectModel/dashBoard.js";
import PreRecordingPage from "../screenObjectModel/preRecording.js";
import RecordingScreenPage from "../screenObjectModel/recordingScreen.js";
import FeedBackScreen from "../screenObjectModel/feedBack.js";
import PracticeModeScreen from "../screenObjectModel/practiseMode.js";
import BottomSheetScreen from "../screenObjectModel/bottomsheet.js";
import LoginPage from "../screenObjectModel/login.js";
import ForgotPassword from "../screenObjectModel/forgotPassword.js";
import EHRScreen from "../screenObjectModel/ehr.js";
beforeEach(() => {
  allureReporter.addSuite("E2E Test");
  allureReporter.addOwner("Mobile Team");
  allureReporter.addEpic("socratic AI IOS Automation");
});
it("verify errror message Forgot password screen for Invalid Email", async () => {
  await ForgotPassword.verifyForgotPasswordWithInvalidEmail();
});
it("verrify error message in Forgot Password screen For Unrigistered mail", async () => {
  await ForgotPassword.verifyForgotPasswordWithUnregisteredEmail();
});
it("verify Error message in Forgot Password screen when Email is Not Provided", async () => {
  await ForgotPassword.verifyForgotPasswordWithoutEmail();
});
it("verify Forgot Password mail generation", async () => {
  await ForgotPassword.verifyForgotPasswordWithRegisteredEmail();
  await validate(ForgotPassword.emailSentVerification);
});
it("Verify Error Message when Email not provided", async () => {
  await LoginPage.verifyEmailNotProvided();
});
it("Verify Error Message when Email is not registered", async () => {
  await LoginPage.verifyEmailNotRegistered();
});
it("Verify Error Message when Email format is invalid", async () => {
  await LoginPage.verifyInvalidEmailFormat();
});
it("Verify Error Message when  Password is empty", async () => {
  await LoginPage.verifyPasswordNotProvided();
});
it("Verify Error Message when  Password is incorrect", async () => {
  await LoginPage.verifyIncorrectPassword();
});
it("Login", async () => {
  await LoginPage.verifyLoginWithCorrectCredentials();
});
it("Support/mail verification", async () => {
  await DashBoardPage.supportMailVerification();
  await DashBoardPage.callerOptionVerification();
});
it("Recommended cases E2E Flow", async () => {
  await DashBoardPage.RecomendadCase(120000);
  await RecordingScreenPage.endStationScenario(120000);
  await FeedBackScreen.feedbackScreenFlow();
  await FeedBackScreen.backNavigationToDashBoard();
  await validate(DashBoardPage.hamburger);
});
it("Random Case E2E flow", async () => {
  await DashBoardPage.playRandomCase(120000);
  await RecordingScreenPage.endStationScenario(conversationTime);
  await FeedBackScreen.feedbackScreenFlow();
  await FeedBackScreen.backNavigationToDashBoard();
  await validate(DashBoardPage.hamburger);
});
it("Full case E2E Flow", async () => {
  await DashBoardPage.playFullCase(120000);
  await RecordingScreenPage.NotesFeatures();
  await RecordingScreenPage.cdssFeature();
  await RecordingScreenPage.ehrFeature();
  await RecordingScreenPage.notes();
  await EHRScreen.handelEHRScreen();
  await RecordingScreenPage.endStationScenario(120000);
  await FeedBackScreen.feedbackScreenFlow();
  await FeedBackScreen.backNavigationToDashBoard();
  await validate(DashBoardPage.hamburger);
});
it("Physical Diognosis case", async () => {
  await DashBoardPage.playPdCase(120000);
  await RecordingScreenPage.endStationScenario(120000);
  await FeedBackScreen.feedbackScreenFlow();
  await FeedBackScreen.backNavigationToDashBoard();
  await validate(DashBoardPage.hamburger);
});
it("Single Station Case", async () => {
  await DashBoardPage.playSingleStationCase(120000);
  await RecordingScreenPage.endStationScenario(120000);
  await FeedBackScreen.feedbackScreenFlow();
  await FeedBackScreen.backNavigationToDashBoard();
  await validate(DashBoardPage.hamburger);
});
it("Circuits E2E flow ", async () => {
 const count = await PracticeModeScreen.circitsFlow(120000);
  await RecordingScreenPage.endStationScenario(120000,);
  await FeedBackScreen.feedbackScreenFlow(count);
  await FeedBackScreen.backNavigationToDashBoard();
  await validate(DashBoardPage.hamburger);
});
it("All Individual Station E2EFlow", async () => {
  await DashBoardPage.practiseBtn.click();
    await findElement("left", PracticeModeScreen.singStationCaseBtn, PracticeModeScreen.caseTypeScroollView)
    await PracticeModeScreen.singStationCaseBtn.click()
    await PracticeModeScreen.executeFlowForAllStations(120000)
  
  
});
it("logout", async () => {
  await DashBoardPage.logoutFunctinality();
  await validate(LoginPage.loginBtn);
});
