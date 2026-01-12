import { findElement, isExisting } from "../../helper/helper";
import allureReporter from "@wdio/allure-reporter";
import PracticeModeScreen from "../screenObjectModel/practiseMode.js";
import DashBoardPage from "./dashBoard";
import {
  validate,
  waitForElement,
  verifyAndClick,
  verify,
} from "../../helper/helper";

class FeedBackScreen {
  get backBtn() {
    return $();
  }
  get caseDetailsAndTranscriptBtn() {
    return $();
  }
  get gotoCasesBtn() {
    return $();
  }
  get gotoCircuitsBtn() {
    return $();
  }
  get rubricsBtn() {
    return $();
  }
  get score() {
    return $();
  }
  get stationScrollView() {
    return $();
  }
  get resultTypeScrollView() {
    return $();
  }
  get nextStationBtn() {
    return $();
  }
  get nextCaseBtn() {
    return $();
  }

  async getStationList(scrollableElementName) {
    const allElements = await scrollableElementName.$$("*");
    const names = [];
    for (const el of allElements) {
      const name = await el.getAttribute("name");
      if (name) {
        names.push(name);
      }
    }
    console.log(names.length);
    return { count: names.length, names: names };
  }

  async handleFeedBackReport(scrollableElementName, bottomSheetCount) {
    const { names, count } = await this.getStationList(scrollableElementName);
    if (bottomSheetCount == count) {
      allureReporter.addDescription(
        "we Have verified the stattions/cases count in Feedback Screen and Bottomsheet are matching"
      );
    } else {
      allureReporter.addIssue(
        "Station/ Cases count in Feedback Screen and Bottomsheet are not matching"
      );
    }
    const firstElement = await $();
    await findElement("right", firstElement, this.stationScrollView);
    await firstElement.click();

    for (const name of names) {
      const el = await $();
      await findElement("left", el, this.stationScrollView); // scroll to element
      await el.click();

      await this.score.click();
      const scoreScreenshot = await browser.takeScreenshot();
      allureReporter.addAttachment(
        "Rubrics Screenshot",
        Buffer.from(scoreScreenshot, "base64"),
        "image/png"
      );
      await this.rubricsBtn.click();
      const rubricsScreenshot = await browser.takeScreenshot();
      allureReporter.addAttachment(
        "Rubrics Screenshot",
        Buffer.from(rubricsScreenshot, "base64"),
        "image/png"
      );
    }
    await findElement("right", firstElement, this.stationScrollView);
    await firstElement.click();
  }

  async feedbackScreenFlow(count) {
    await waitForElement(this.caseDetailsAndTranscriptBtn);
    await this.handleFeedBackReport(this.stationScrollView, count);
    await validate(this.rubricsBtn);
  }

  async backNavigationToDashBoard() {
    await waitForElement(this.caseDetailsAndTranscriptBtn);
    if (await isExisting(this.gotoCasesBtn)) {
      await this.gotoCasesBtn.click();
      console.log("we are handeling the cases Back Naviation");
    } else if (await isExisting(this.gotoCircuitsBtn)) {
      await this.gotoCircuitsBtn.click();
      console.log("we are handeling the circuits back Navigation");
    } else {
      console.error("Something Went Wrong");
    }
    await PracticeModeScreen.dashBoardBtn.click();
  }
}

export default new FeedBackScreen();
