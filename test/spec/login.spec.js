import allureReporter from "@wdio/allure-reporter";
import Login from "../screenObjectModel/login.js";
import { isExisting, validate, restart } from "../../helper/helper.js";
import DashBoardPage from "../screenObjectModel/dashBoard.js";

beforeEach(async () => {
  allureReporter.addOwner("Mobile Team");
  allureReporter.addEpic("Socratic AI IOS Automation");
});
afterEach(async () => {
  await restart();
});
it("Verify error message when password is not provided", async () => {
  await Login.enterEmail(process.env.Email);
  await Login.selectOption();
  await Login.enterPassword("");
  await validate(Login.passwordRequired);
});

it("Verify error message when an incorrect password is entered", async () => {
  await Login.enterEmail(process.env.Email);
  await Login.selectOption();
  await Login.enterPassword("WrongPassword");
  await validate(Login.wrongPassword);
});

it("Verify error message when email is not provided", async () => {
  await Login.enterEmail("");
  await validate(Login.emailRequired);
});

it("Verify error message when an incorrectly formatted email is entered", async () => {
  await Login.enterEmail("aefqerf2.gmail.com");
  await validate(Login.invalidEmailError);
});

it("Verify error message when the email is not registered", async () => {
  await Login.enterEmail("aefqerf2@gmail.com");
  await validate(Login.emailNotRegisteredError);
});

it.only("Verify login with correct credentials", async () => {
  await Login.enterEmail(process.env.Email);
  await Login.selectOption();
  await Login.enterPassword(process.env.Password);
  if (await isExisting(DashBoardPage.notificatonAlertMsg)) {
    await DashBoardPage.notificationsAllowBtn.click();
  } else {
    console.log("Notifications are already allowed");
  }
  try {
    const isprivacyPolicylinkVisible =
      await Login.privacypolocyLink.isDisplayed();
    if (isprivacyPolicylinkVisible) {
      await Login.privacypolocyLink.click();
      await validate(Login.privacyPolicyText);
      await back();
    } else {
      console.log("Privacy policy link is not visible");
    }
  } catch (error) {
    allureReporter.addIssue("PRIVACY_POLICY_LINK_NOT_VISIBLE");
  }
  await Login.acceptAndContinueBtn.click();
  await validate(DashBoardPage.loginSuccessfulText);
});
