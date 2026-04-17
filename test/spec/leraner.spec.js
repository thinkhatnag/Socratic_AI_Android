import allureReporter from "@wdio/allure-reporter";
import {
  validate,
  verifyAndClick,
  swipe,
  findElement,
  waitForElement,
  isExisting,
  restart,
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
  allureReporter.addSuite("Learner Flow Test");
  allureReporter.addOwner("QA Mbile");
  allureReporter.addEpic("socratic AI IOS Automation");
});
beforeEach(async () => {});
it("", async () => {
  await DashBoardPage.practiseBtn.click();
  await findElement(
    "left",
    PracticeModeScreen.singStationCaseBtn,
    PracticeModeScreen.caseTypeScroollView,
  );
  await PracticeModeScreen.singStationCaseBtn.click();
  await PracticeModeScreen.selectStationByName("Focused History");
  await PracticeModeScreen.playBtn.click();
  const { stationCount, stationData, caseDetails, caseContext } =
    await PreRecordingPage.getData();
  await RecordingScreenPage.verifySesseccionbegin();
  await RecordingScreenPage.verifyConversationType();
  await RecordingScreenPage.endStationBtn.click()
  await FeedBackScreen.feedbackScreenFlow(stationCount);
  await restart();
});

it("", async () => {
  await DashBoardPage.practiseBtn.click();
  await findElement(
    "left",
    PracticeModeScreen.singStationCaseBtn,
    PracticeModeScreen.caseTypeScroollView,
  );
  await PracticeModeScreen.singStationCaseBtn.click();
  await PracticeModeScreen.selectStationByName("Physical Examination");
  await PracticeModeScreen.playBtn.click();
  const { stationCount, stationData, caseDetails, caseContext } =
    await PreRecordingPage.getData();
  await RecordingScreenPage.verifySesseccionbegin();
  await RecordingScreenPage.verifyConversationType();
  await RecordingScreenPage.endStationBtn.click()
  await FeedBackScreen.feedbackScreenFlow(stationCount);
  await restart();
});

it("", async () => {
  await DashBoardPage.practiseBtn.click();
  await findElement(
    "left",
    PracticeModeScreen.singStationCaseBtn,
    PracticeModeScreen.caseTypeScroollView,
  );
  await PracticeModeScreen.singStationCaseBtn.click();
  await PracticeModeScreen.selectStationByName("Assessment");
  await PracticeModeScreen.playBtn.click();
  const { stationCount, stationData, caseDetails, caseContext } =
    await PreRecordingPage.getData();
  await RecordingScreenPage.verifySesseccionbegin();
  await RecordingScreenPage.verifyConversationType();
  await RecordingScreenPage.endStationBtn.click()
  await FeedBackScreen.feedbackScreenFlow(stationCount);
  await restart();
});

it("", async () => {
  await DashBoardPage.practiseBtn.click();
  await findElement(
    "left",
    PracticeModeScreen.singStationCaseBtn,
    PracticeModeScreen.caseTypeScroollView,
  );
  await PracticeModeScreen.singStationCaseBtn.click();
  await PracticeModeScreen.selectStationByName("Diagnostic Tests");
  await PracticeModeScreen.playBtn.click();
  const { stationCount, stationData, caseDetails, caseContext } =
    await PreRecordingPage.getData();
  await RecordingScreenPage.verifySesseccionbegin();
  await RecordingScreenPage.verifyConversationType();
  await RecordingScreenPage.endStationBtn.click()
  await FeedBackScreen.feedbackScreenFlow(stationCount);
  await restart();
});

it("", async () => {
  await DashBoardPage.practiseBtn.click();
  await findElement(
    "left",
    PracticeModeScreen.singStationCaseBtn,
    PracticeModeScreen.caseTypeScroollView,
  );
  await PracticeModeScreen.singStationCaseBtn.click();
  await PracticeModeScreen.selectStationByName("SOAP Note");
  await PracticeModeScreen.playBtn.click();
  const { stationCount, stationData, caseDetails, caseContext } =
    await PreRecordingPage.getData();
  await RecordingScreenPage.verifySesseccionbegin();
  await RecordingScreenPage.verifyConversationType();
  await RecordingScreenPage.endStationBtn.click()
  await FeedBackScreen.feedbackScreenFlow(stationCount);
  await restart();
});

it("", async () => {
  await DashBoardPage.practiseBtn.click();
  await findElement(
    "left",
    PracticeModeScreen.singStationCaseBtn,
    PracticeModeScreen.caseTypeScroollView,
  );
  await PracticeModeScreen.singStationCaseBtn.click();
  await PracticeModeScreen.selectStationByName("Professionalism");
  await PracticeModeScreen.playBtn.click();
  const { stationCount, stationData, caseDetails, caseContext } =
    await PreRecordingPage.getData();
  await RecordingScreenPage.verifySesseccionbegin();
  await RecordingScreenPage.verifyConversationType();
  await RecordingScreenPage.endStationBtn.click()
  await FeedBackScreen.feedbackScreenFlow(stationCount);
  await restart();
});

it("", async () => {
  await DashBoardPage.practiseBtn.click();
  await findElement(
    "left",
    PracticeModeScreen.singStationCaseBtn,
    PracticeModeScreen.caseTypeScroollView,
  );
  await PracticeModeScreen.singStationCaseBtn.click();
  await PracticeModeScreen.selectStationByName("Patient Education");
  await PracticeModeScreen.playBtn.click();
  const { stationCount, stationData, caseDetails, caseContext } =
    await PreRecordingPage.getData();
  await RecordingScreenPage.verifySesseccionbegin();
  await RecordingScreenPage.verifyConversationType();
  await RecordingScreenPage.endStationBtn.click()
  await FeedBackScreen.feedbackScreenFlow(stationCount);
  await restart();
});

it("x", async () => {
  await DashBoardPage.practiseBtn.click();
  await findElement(
    "left",
    PracticeModeScreen.singStationCaseBtn,
    PracticeModeScreen.caseTypeScroollView,
  );
  await PracticeModeScreen.singStationCaseBtn.click();
  await PracticeModeScreen.selectStationByName("Procedures");
  await PracticeModeScreen.playBtn.click();
  const { stationCount, stationData, caseDetails, caseContext } =
    await PreRecordingPage.getData();
  await RecordingScreenPage.verifySesseccionbegin();
  await RecordingScreenPage.verifyConversationType();
  await RecordingScreenPage.endStationBtn.click()
  await FeedBackScreen.feedbackScreenFlow(stationCount);
  await restart();
});
