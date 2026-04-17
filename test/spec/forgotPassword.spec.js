import { restart, validate } from "../../helper/helper.js";
import ForgotPassword from "../screenObjectModel/forgotPassword.js";
import Login from "../screenObjectModel/login.js";
import allureReporter from "@wdio/allure-reporter";

afterEach(async () => {
  await restart();
});
it("Verify forgot password screen error message not providing the email", async () => {
  await ForgotPassword.enterEmail("");
  await validate(ForgotPassword.emailRequired);
});

it("Verify forgot password screen providing the invalid email", async () => {
  await Login.enterEmail(process.env.Email);
  await Login.selectOption();
  await Login.forgotPasswordBtn.click();
  await ForgotPassword.enterEmail("kqekvcywvcc.gmail.com");
  await validate(ForgotPassword.invalidEmailError);
});

it("Verify forgot password screen providing the not registered email", async () => {
  await Login.enterEmail(process.env.Email);
  await Login.selectOption();
  await Login.forgotPasswordBtn.click();
  await ForgotPassword.enterEmail("notregistered@gmail.com");
  await validate(ForgotPassword.emailNotRegisteredError);
});

it("Verify forgot password screen providing the registered email", async () => {
  await Login.enterEmail(process.env.Email);
  await Login.selectOption();
  await Login.forgotPasswordBtn.click();
  await ForgotPassword.sendResetLinkBtn.click();
  await validate(ForgotPassword.emailSentSuccessMsg);
});
