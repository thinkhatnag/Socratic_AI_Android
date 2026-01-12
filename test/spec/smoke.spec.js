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
beforeEach(() => {
  allureReporter.addSuite("Smoke Test");
  allureReporter.addOwner("Mobile Team");
  allureReporter.addEpic("socratic AI IOS Automation");
});
it("login", async () => {
  await LoginPage.verifyLoginWithCorrectCredentials();
});

it("Random Case E2E flow", async () => {
  await DashBoardPage.playRandomCase(10000);
  await RecordingScreenPage.endStationScenario(conversationTime);
  await FeedBackScreen.feedbackScreenFlow();
  await FeedBackScreen.backNavigationToDashBoard();
  await validate(DashBoardPage.hamburger);
});

it("logout", async () => {
  await DashBoardPage.logOutFunctinality();
  await validate(LoginPage.loginBtn);
});
