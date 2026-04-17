import {
  hideKeyboard,
  verify,
  verifyAndClick,
  swipe,
} from "../../helper/helper.js";
class LoginPage {
  // --- Login Page Elements ---
  get emailTextField() {
    return $(
      '-android uiautomator:new UiSelector().className("android.view.View").instance(3)',
    );
  }
  get emailField() {
    return $(
      '-android uiautomator:new UiSelector().className("android.widget.EditText")',
    );
  }
  get passwordTextField() {
    return $(
      `-android uiautomator:new UiSelector().className("android.widget.EditText")`,
    );
  }

  get passwordField() {
    return $(
      `-android uiautomator:new UiSelector().className("android.widget.EditText")`,
    );
  }

  get loginBtn() {
    return $(`android=new UiSelector().text("Sign In").instance(1)`);
  }

  get passwordRequired() {
    return $(`android=new UiSelector().text("Password is required")`);
  }

  get emailRequired() {
    return $(`android=new UiSelector().text("Email is required")`);
  }

  get invalidEmailError() {
    return $(`android=new UiSelector().text("Please enter valid email")`);
  }

  get homeScreenAnimation() {
    return $(`android=`);
  }

  get passwordFieldEyeIcon() {
    return $(
      `android=new UiSelector().className("android.view.View").instance(13)`,
    );
  }
  get continueBtn() {
    return $(`android=new UiSelector().text("Continue")`);
  }

  get wrongPasswordError() {
    return $(`android=new UiSelector().text("Wrong Password")`);
  }

  get emailNotRegisteredError() {
    return $(`android=new UiSelector().text("User does not exist")`);
  }
  get forgotPasswordBtn() {
    return $(`android=new UiSelector().text("Forgot Password?")`);
  }
  get tenentDropDown() {
    return $(`android=new UiSelector().text("Socratic AI Test")`);
  }
  get multitenenatQaOption() {
    return $(`android=new UiSelector().text("Socratic AI QA")`);
  }
  get getStartedBtn() {
    return $(`android=new UiSelector().text("Get Started")`);
  }
  get privacypolocyLink() {
    return $(`android=new UiSelector().text("View Privacy Policy")`);
  }
  get privacyPolicyText() {
    return $(`android=new UiSelector().text("Socratic AI — Privacy Policy")`);
  }
  get acceptAndContinueBtn() {
    return $(`android=new UiSelector().text("Accept & Continue")`);
  }
  // --- Optional Helper Methods ---
  async enterEmail(email) {
    await driver.pause(5000);
    const isGetStartedBtnVisible = await this.getStartedBtn.isDisplayed();
    if (isGetStartedBtnVisible) {
      await this.getStartedBtn.click();
    } else {
      console.log(
        "Get Started button is not visible, proceeding with email entry.",
      );
    }
    await verifyAndClick(this.emailTextField);
    await verifyAndClick(this.emailField);
    await this.emailField.setValue(email);
    await hideKeyboard();
    await this.continueBtn.click();
  }
  async selectOrganisation(organisationName) {
    await this.organisationNameField.click();
    const organisationOption = $(
      `android=new UiSelector().text("${organisationName}")`,
    );
    await organisationOption.click();
    await this.continueBtn.click();
  }

  async enterPassword(password) {
    await driver.pause(5000);

    await verifyAndClick(this.passwordTextField);
    await verifyAndClick(this.passwordField);
    await this.passwordField.setValue(password);
    await hideKeyboard();
    await this.loginBtn.click();
  }
  get SupportLink() {
    return $(``);
  }
  async selectOption() {
    await driver.pause(2000);
    const isDropdownVisible = await this.tenentDropDown.isExisting();
    console.log("Dropdown Visible: ", isDropdownVisible);
    const isQaOptionVisible = await this.multitenenatQaOption.isDisplayed();
    await driver.pause(2000);
    if (isDropdownVisible) {
      await this.tenentDropDown.click();
      await this.multitenenatQaOption.click();
      await this.continueBtn.click();
    } else if (isQaOptionVisible) {
      await this.multitenenatQaOption.click();
      await this.continueBtn.click();
    } else {
      console.log(
        "Tenant dropdown and QA option are not visible. Exiting flow.",
      );
      return;
    }
  }
  async activategmailApp() {
    const gmailBundleId = "com.google.android.gm";
    await driver.activateApp(gmailBundleId);
    const gmailAppState = await driver.execute("mobile: queryAppState", {
      bundleId: gmailBundleId,
    });
    if (gmailAppState !== 4) {
      throw new Error(
        `Gmail (${gmailBundleId}) is not active. Current app state: ${gmailAppState}`,
      );
    }
    console.log("Gmail is active");
    await driver.pause(5000);
    await verify(this.SupportLink);
    await driver.pause(2000);
  }
  async restartApp() {
    const bundleId = process.env.BUNDLE_ID;
    await driver.terminateApp(bundleId);
    await driver.activateApp(bundleId);
  }
}

export default new LoginPage();
