import {
  verify,
  verifyAndClick,
  validate,
  hideKeyboard,
} from "../../helper/helper.js";
import Login from "./login.js";

class ForgotPassword {
  // --- Element Getters ONLY ---

  get sendResetLinkBtn() {
    return $(`android=new UiSelector().text("Send Reset Link")`);
  }

  get loginBtn() {
    return $(`android=new UiSelector().text("Log In")`);
  }

  get invalidEmailError() {
    return $(`android=new UiSelector().text("Please enter valid email")`);
  }

  get emailSentVerification() {
    return $(`android=`); // TODO: add correct selector
  }

  get resetLinkSuccessMessage() {
    return $(
      `android= new UiSelector().text("Password reset link has been successfully sent to your email. Please go to your mail and verify.")`,
    );
  }

  get emailRequired() {
    return $(`android=new UiSelector().text("Email is required")`);
  }
  get emailFieldEditBtn() {
    return $(
      `android=new UiSelector().className("android.view.View").instance(9)`,
    );
  }
  get continueToLoginBtn() {
    return $(`android=new UiSelector().text("Continue to Login")`);
  }
  async emailField() {
    await this.emailFieldEditBtn.click();
    const emailField = await $(
      `android=new UiSelector().text(${process.env.Email})`,
    );
    await emailField.click();
    await emailField.clearValue();
  }

  async forgotPasswordScreen() {
    await Login.enterEmail(process.env.Email);
    await Login.selectOption();
    await Login.forgotPasswordBtn.click();
  }

  async enterEmail(email) {
    await this.forgotPasswordScreen();
    await this.emailField();
    await this.emailField.setValue(email);
    await hideKeyboard();
    await this.sendResetLinkBtn.click();
  }

  async verifyForgotPasswordWithoutEmail() {
    await this.sendResetLinkBtn.click();
    await validate(this.emailRequired);
  }

  async verifyForgotPasswordWithInvalidEmail() {
    await this.emailField.click();
    await this.emailField.setValue("whjebwf.ldcwj");
    await this.sendResetLinkBtn.click();
    await validate(this.invalidEmailError);
  }

  async verifyForgotPasswordWithRegisteredEmail() {
    await this.emailField.click();
    await this.emailField.setValue(process.env.Email);
    await this.sendResetLinkBtn.click();
  }
}

export default new ForgotPassword();
