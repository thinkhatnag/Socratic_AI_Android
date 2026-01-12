import { verify, verifyAndClick, validate } from "../../helper/helper.js";

class ForgotPassword {
  // --- Element Getters ONLY ---
  get emailField() {
    return $();
  }

  get sendResetLinkBtn() {
    return $();
  }

  get loginBtn() {
    return $();
  }

  get invalidEmailError() {
    return $();
  }

  get emailNotRegisteredError() {
    return $();
  }

  get emailSentVerification() {
    return $(); // TODO: add correct selector
  }

  get continueToLoginBtn() {
    return $();
  }

  get emailRequired() {
    return $();
  }

  get doneBtn() {
    return $();
  }

  get forgotPasswordBtn() {
    return $();
  }

  async enterEmail(email) {
    await this.forgotPasswordBtn.click();
    await this.emailField.click();
    await this.emailField.setValue(email);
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

  async verifyForgotPasswordWithUnregisteredEmail() {
    await this.emailField.click();
    await this.emailField.setValue("nagasurendra810@gmail.com");
    await this.sendResetLinkBtn.click();
    await validate(this.emailNotRegisteredError);
  }

  async verifyForgotPasswordWithRegisteredEmail() {
    await this.emailField.click();
    await this.emailField.setValue(process.env.Email);
    await this.sendResetLinkBtn.click();
  }
}

export default new ForgotPassword();
