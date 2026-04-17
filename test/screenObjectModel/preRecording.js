import { findElement, verify, verifyAndClick } from "../../helper/helper.js";
class PreRecordingPage {
  // --- Direct getters with selectors ---
  get backBtn() {
    return $("");
  }
  get viewEhrBtn() {
    return $("");
  }
  get preRecordingScreenScrollView() {
    return $("");
  }
  get vitalSignsText() {
    return $("");
  }
  get vitalSignsScrollView() {
    return $("");
  }
  get caseDetailsText() {
    return $("");
  }
  get caseDetailsScrollView() {
    return $("");
  }
  get caseContextBtn() {
    return $("");
  }
  get stationTaskText() {
    return $("");
  }
  get stationTaskScrollView() {
    return $("");
  }
  get caseContextScrollView() {
    return $("");
  }
  get continueBtn() {
    return $("");
  }
  get continueCaseBtn() {
    return $("");
  }
  get startCaseBtn() {
    return $("");
  }
  get retakeBtn() {
    return $("");
  }
  get viewResult() {
    return $("");
  }
  get audioPermissionAlert() {
    return $(
      `android=new UiSelector().resourceId("com.android.permissioncontroller:id/permission_allow_foreground_only_button")`,
    );
  }
  get audioPermissionAlertAccept() {
    return $(
      `android=new UiSelector().resourceId("com.android.permissioncontroller:id/permission_allow_foreground_only_button")`,
    );
  }
  get phonePermissionAlert() {
    return $(
      `android=new UiSelector().resourceId("com.android.permissioncontroller:id/permission_message")`,
    );
  }
  get phonePermissionAlertAccept() {
    return $(
      `android=new UiSelector().resourceId("com.android.permissioncontroller:id/permission_allow_button")`,
    );
  }
  // --Helper Functions --
  async scrollVerification() {
    await findElement(
      "up",
      this.caseDetailsText,
      this.preRecordingScreenScrollView,
    );
    await verify(this.caseDetailsText);
    await findElement(
      "down",
      this.stationTaskText,
      this.preRecordingScreenScrollView,
    );
    await verify(this.stationTaskText);
    await findElement(
      "up",
      this.startCaseBtn,
      this.preRecordingScreenScrollView,
    );
  }
  async handelCaseContext() {
    if (!(await this.caseContextBtn.isDisplayed())) {
      await verifyAndClick(this.startCaseBtn);
    } else {
      await verifyAndClick(this.startCaseBtn);
      await verifyAndClick(this.continueBtn);
    }
  }
  async handlstartCase(caseContextDisplayed) {
    const isRetakeBtnDisplayed = await this.retakeBtn.isDisplayed();

    if (isRetakeBtnDisplayed) {
      await this.retakeBtn.click();
    } else {
      await this.startCaseBtn.click();
    }

    await driver.pause(2000);

    if (caseContextDisplayed) {
      await verifyAndClick(this.continueBtn); // appears after retake/start when case context exists
    } else {
      console.log(
        "No case context, directly starting the case without clicking continue",
      );
    }
  }

  async vieewEhr() {
    await verifyAndClick(this.viewEhrBtn);
  }
  async getData() {
    await findElement(
      "up",
      this.caseDetailsText,
      this.preRecordingScreenScrollView,
    );
    const caseDetailsIndex = await this.getScrollViewIndexAfter("Case Details");
    const caseDetails = await this.extractTexts(caseDetailsIndex);
    console.log("Case Details:\n", caseDetails);
    let caseContext = null;
    const caseContextDisplayed = await this.caseContextBtn.isExisting();
    if (caseContextDisplayed) {
      await this.caseContextBtn.click();
      await browser.pause(1000);
      const caseContextIndex =
        await this.getScrollViewIndexAfter("Case Context");
      caseContext = await this.extractTexts(caseContextIndex);
      console.log("Case Context:\n", caseContext);
    } else {
      console.log("No case context — skipping");
    }
    await this.stationTaskText.click();
    await browser.pause(1000);
    const stationTaskIndex =
      await this.getScrollViewIndexAfter("Station Tasks");
    const stationDetails = await this.extractTexts(stationTaskIndex);
    console.log("Station Details:\n", stationDetails);
    const allTextParts = stationDetails.split("\n");
    const stations = [];
    let i = 0;
    while (i < allTextParts.length) {
      if (allTextParts[i].startsWith("Station Time:")) {
        stations.push({
          stationName: allTextParts[i - 1] ?? null,
          taskDescription: allTextParts[i + 1] ?? null,
        });
        i += 2;
      } else {
        i++;
      }
    }
    const stationCount = stations.length;
    const stationData = Object.fromEntries(
      stations.map(({ stationName, taskDescription }) => [
        stationName,
        taskDescription,
      ]),
    );
    console.log("Station Count:", stationCount);
    console.log("Station Data:", JSON.stringify(stationData, null, 2));

    return {
      stationCount,
      stationData,
      caseDetails,
      caseContext,
      stationDetails,
      caseContextDisplayed,
    };
  }
  async getScrollViewIndexAfter(labelName) {
    const allScrollViews = await $$(``);
    const labelElement = await $(`~${labelName}`);
    const labelRect = await labelElement.getLocation();
    let closestIndex = null;
    let closestDistance = Infinity;
    for (let i = 0; i < allScrollViews.length; i++) {
      const rect = await allScrollViews[i].getLocation();
      if (rect.y > labelRect.y) {
        const distance = rect.y - labelRect.y;
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = i + 1;
        }
      }
    }
    console.log(`Scroll view index after "${labelName}":`, closestIndex);
    return closestIndex;
  }

  async extractTexts(index) {
    const elements = await $$(``);
    const arr = Array.isArray(elements) ? elements : [elements];
    const parts = [];
    for (const el of arr) {
      try {
        const text = await el.getText();
        if (text && text.trim() !== "") parts.push(text.trim());
      } catch (e) {}
    }
    return parts.join("\n");
  }
}
export default new PreRecordingPage();
