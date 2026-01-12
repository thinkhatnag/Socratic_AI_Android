import ForgotPassword from "../screenObjectModel/forgotPassword.js";
import allureReporter from "@wdio/allure-reporter";
beforeEach(async () => {
  allureReporter.addOwner("Mobile Team");
  allureReporter.addEpic("socratic AI IOS Automation");
});
it("Verify forgot password screen error message not providing the email", async () => {
  await ForgotPassword.verifyForgotPasswordWithoutEmail();
});

it("Verify forgot password screen providing the invalid email", async () => {
  await ForgotPassword.verifyForgotPasswordWithInvalidEmail();
});

it("Verify forgot password screen providing the not registered email", async () => {
  await ForgotPassword.verifyForgotPasswordWithUnregisteredEmail();
});

it("Verify forgot password screen providing the registered email", async () => {
  await ForgotPassword.verifyForgotPasswordWithRegisteredEmail();
});
