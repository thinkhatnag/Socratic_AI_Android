import { verify, verifyAndClick } from "../../helper/helper.js";

class LoginPage {
  // --- Login Page Elements ---
  get emailField() {
    return $();
  }

  get passwordField() {
    return $();
  }

  get loginBtn() {
    return $();
  }

  get passwordRequired() {
    return $();
  }

  get wrongPassword() {
    return $();
  }

  get emailRequired() {
    return $();
  }

  get invalidEmailError() {
    return $();
  }

  get emailNotRegisteredError() {
    return $();
  }

  get homeScreenAnimation() {
    return $();
  }

  get passwordFieldEyeIconOpen() {
    return $();
  }

  get passwordFieldEyeIconClose() {
    return $();
  }

  get doneBtn() {
    return $();
  }

  // --- Optional Helper Methods ---
  async enterEmail(email) {
    await verifyAndClick(this.emailField);
    await this.emailField.setValue(email);
    await verifyAndClick(this.doneBtn);
  }

  async enterPassword(password) {
    await verifyAndClick(this.passwordField);
    await this.passwordField.setValue(password);
    await verifyAndClick(this.doneBtn);
  }

  async verifyPasswordNotProvided() {
    await this.enterEmail(process.env.Email);
    await verifyAndClick(this.loginBtn);
    await validate(this.passwordRequired);
  }

  async verifyIncorrectPassword() {
    await this.enterEmail(process.env.Email);
    await this.enterPassword("eiweufhhuebb");
    await verifyAndClick(this.loginBtn);
    await validate(this.wrongPassword);
  }

  async verifyEmailNotProvided() {
    await verifyAndClick(this.loginBtn);
    await validate(this.emailRequired);
  }

  async verifyInvalidEmailFormat() {
    await this.enterEmail("jdnbcqeohdfvk");
    await verifyAndClick(this.loginBtn);
    await validate(this.invalidEmailError);
  }

  async verifyEmailNotRegistered() {
    await this.enterEmail("nag.subbarayudu@thinkhat.com");
    await this.enterPassword("dhccbbsidbiwbiie");
    await verifyAndClick(this.loginBtn);
    await validate(this.emailNotRegisteredError);
  }

  async verifyLoginWithCorrectCredentials() {
    await this.enterEmail(process.env.Email);
    await this.enterPassword(process.env.Password);
    await verifyAndClick(this.loginBtn);
    await validate(this.homeScreenAnimation);
  }
}

export default new LoginPage();
