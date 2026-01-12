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
beforeEach(() => {
  allureReporter.addSuite("Regression Test");
  allureReporter.addOwner("Mobile Team");
  allureReporter.addEpic("socratic AI IOS Automation");
});
beforeEach(async () => {});
it("Forgot Password flow", async () => {
  await ForgotPassword.verifyForgotPasswordWithRegisteredEmail();
  await validate(ForgotPassword.emailSentVerification);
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
  await RecordingScreenPage.endStationScenario(120000);

  await FeedBackScreen.feedbackScreenFlow();
  await FeedBackScreen.backNavigationToDashBoard();
  await validate(DashBoardPage.hamburger);
});
it("Full case E2E Flow", async () => {
  await DashBoardPage.playFullCase(120000);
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
  await RecordingScreenPage.endStationScenario(conversationTime);
  await FeedBackScreen.feedbackScreenFlow();
  await FeedBackScreen.backNavigationToDashBoard();
  await validate(DashBoardPage.hamburger);
});
it("Circuits E2E flow ", async () => {
  await PracticeModeScreen.circitsFlow(120000);
  await RecordingScreenPage.endStationScenario(120000);
  await FeedBackScreen.feedbackScreenFlow();
  await FeedBackScreen.backNavigationToDashBoard();
  await validate(DashBoardPage.hamburger);
});

it("logout", async () => {
  await DashBoardPage.logoutFunctinality();
  await validate(LoginPage.loginBtn);
});
