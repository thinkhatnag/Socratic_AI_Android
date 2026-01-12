import allureReporter from "@wdio/allure-reporter";

import Login from "../screenObjectModel/login.js";

beforeEach(async () => {
  allureReporter.addOwner("Mobile Team");
  allureReporter.addEpic("socratic AI IOS Automation");
});

it("Verify error message when password is not provided", async () => {
  await Login.verifyPasswordNotProvided();
});

it("Verify error message when an incorrect password is entered", async () => {
  await  Login.verifyIncorrectPassword();
});

it("Verify error message when email is not provided", async () => {
  await  Login.verifyEmailNotProvided();
});

it("Verify error message when an incorrectly formatted email is entered", async () => {
  await  Login.verifyInvalidEmailFormat();
});

it("Verify error message when the email is not registered", async () => {
  await  Login.verifyEmailNotRegistered();
});

it("Verify login with correct credentials", async () => {
  await  Login.verifyLoginWithCorrectCredentials();
});
