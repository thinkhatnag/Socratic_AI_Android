import {
  isExisting,
  verify,
  verifyAndClick,
  waitForElement,
} from "../../helper/helper.js";
import PreRecordingPage from "./preRecording.js";

class BottomSheetScreen {
  get continueBtn() {
    return $();
  }
  get discardAndRetakeBtn() {
    return $();
  }
  get bottomSheetClose() {
    return $();
  }
  get cancelBtn() {
    return $();
  }
  get startCaseBtn() {
    return $();
  }
  get openBottomsheet() {
    return $();
  }
  get retakeBtn() {
    return $();
  }

  async handleCase() {
    await this.openBottomsheet.click();
    const stationsCount = await $$();
    if (await isExisting(this.discardAndRetakeBtn)) {
      await this.discardAndRetakeBtn.click();
    } else if (await isExisting(this.retakeBtn)) {
      await this.retakeBtn.click();
    } else if (await isExisting(this.startCaseBtn)) {
      await this.startCaseBtn.click();
    }
    return stationsCount.length;
  }

  async caseSelection() {
    await this.openBottomsheet.click();
    const circuitCaseSlist = await $$();
    const totalElements = circuitCaseSlist.length;
    console.log(`Total elements found: ${totalElements}`);
    if (totalElements <= 1) {
      console.log(
        "Not enough elements to perform selection. Skipping execution."
      );
      return;
    }
    const selectCount = Math.floor(Math.random() * (totalElements - 1)) + 1;
    console.log(`Selecting ${selectCount} elements`);
    const shuffledIndexes = [...Array(totalElements).keys()].sort(
      () => Math.random() - 0.5
    );

    for (let i = 0; i < selectCount; i++) {
      const element = circuitCaseSlist[shuffledIndexes[i]];

      await element.waitForDisplayed({ timeout: 3000 });

      if (await element.isEnabled()) {
        await element.click();
      }
    }
    return totalElements - selectCount;
  }

  async handlecircuits() {
    await this.openBottomsheet.click();
    if (await isExisting(this.discardAndRetakeBtn)) {
      await this.discardAndRetakeBtn.click();
      const count = await this.caseSelection();
      await this.retakeBtn.click();
      return count;
    } else if (await isExisting(this.startCaseBtn)) {
      const count = await this.caseSelection();
      await this.startCaseBtn.click();
      return count;
    } else {
      console.error("In circuits navigation somthing went wrong");
    }
  }
}

export default new BottomSheetScreen();
