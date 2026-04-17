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
const FEEDBACK_TAB_NAMES = [
  "Score",
  "Rubric Score",
  "Expert Approach",
  "EPA & OPA Competencies",
  "Clinical Reasoning Evaluation",
  "Communication",
  "Self Reflection",
  "Next Steps",
];

class FeedBackScreen {
  get backBtn() {
    return $(
      `//androidx.compose.ui.platform.ComposeView/android.view.View/android.view.View[1]/android.view.View/android.view.View/android.view.View/android.view.View[1]/android.view.View[1]`,
    );
  }
  get caseDetailsAndTranscriptBtn() {
    return $(
      `//androidx.compose.ui.platform.ComposeView/android.view.View/android.view.View[1]/android.view.View/android.view.View/android.view.View/android.view.View[1]/android.view.View[2]/android.widget.Button`,
    );
  }
  get gotoCasesBtn() {
    return $(
      `//androidx.compose.ui.platform.ComposeView/android.view.View/android.view.View[1]/android.view.View/android.view.View/android.view.View/android.view.View[1]/android.view.View[3]/android.widget.Button`,
    );
  }
  get gotoCircuitsBtn() {
    return $();
  }
  get rubricsBtn() {
    return $(`//android.widget.TextView[@text="Rubric Score"]`);
  }
  get score() {
    return $(`//android.widget.TextView[@text="Score"]`);
  }
  get stationScrollView() {
    return $(
      `//androidx.compose.ui.platform.ComposeView/android.view.View/android.view.View[1]/android.view.View/android.view.View/android.view.View/android.view.View[2]/android.view.View/android.view.View[1]/android.view.View`,
    );
  }
  get resultTypeScrollView() {
    return $(
      `//androidx.compose.ui.platform.ComposeView/android.view.View/android.view.View[1]/android.view.View/android.view.View/android.view.View/android.view.View[2]/android.view.View/android.view.View[2]`,
    );
  }
  get resultTypeScrollViewForSingleStation() {
    return $(
      `//androidx.compose.ui.platform.ComposeView/android.view.View/android.view.View[1]/android.view.View/android.view.View/android.view.View/android.view.View[2]/android.view.View/android.view.View`,
    );
  }

  get nextStationBtn() {
    return $(`android=new UiSelector().text("Go to next station")`);
  }
  get nextCaseBtn() {
    return $(`android=new UiSelector().text("Go to Next Case")`);
  }
  get feedbackContentScrollView() {
    return $(`//android.widget.ScrollView`);
  }
  get feedbackContentScrollViewForSingleStation() {
    return $(`//android.widget.ScrollView`);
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

  async extractTabContent(stationCount) {
    const feedbackContentScroll =
      stationCount === 1
        ? this.resultTypeScrollView
        : this.feedbackContentScrollView;
    try {
      const textElements = await feedbackContentScroll.$$(
        "//android.widget.TextView",
      );
      const parts = [];
      for (const el of textElements) {
        const text = await el.getText();
        if (text && text.trim()) {
          parts.push(text.trim());
        }
      }
      return parts.join("\n");
    } catch (e) {
      console.warn("Text extraction failed:", e.message);
      return "";
    }
  }
  async handleFeedBackReport(scrollableElementName, stationCount) {
    const { names: rawNames, count: feedbackCount } = await this.getStationList(
      scrollableElementName,
    );
    const names = [...new Set(rawNames)];
    if (!names || names.length === 0) {
      allureReporter.addIssue(
        "No station names found — feedback report skipped",
      );
      return;
    }
    if (stationCount === feedbackCount) {
      allureReporter.addDescription(
        "Station/case count matches between Feedback Screen and Bottomsheet",
      );
    } else {
      allureReporter.addIssue(
        `Mismatch: expected ${stationCount}, found ${feedbackCount}`,
      );
    }
    const tabScrollView =
      stationCount === 1
        ? this.resultTypeScrollViewForSingleStation
        : this.resultTypeScrollView;
    const stationLoopLimit = Math.min(names.length, stationCount);
    for (let i = 0; i < stationLoopLimit; i++) {
      const name = names[i];
      const stationEl = await $(`//android.widget.TextView[@text="${name}"]`);
      await findElement("left", stationEl, this.stationScrollView);
      await stationEl.click();
      for (let j = 0; j < FEEDBACK_TAB_NAMES.length; j++) {
        const tabName = FEEDBACK_TAB_NAMES[j];
        const tabEl = await $(`//android.widget.TextView[@text="${tabName}"]`);
        await findElement("left", tabEl, tabScrollView);
        await tabEl.click();
        await browser.pause(1000);
        const extractedText = await this.extractTabContent(stationCount);
        const label = `${name} — ${tabName}`;
        if (!extractedText) {
          allureReporter.addIssue(`No content in ${label}`);
        } else {
          allureReporter.addAttachment(
            `${label} — Text`,
            Buffer.from(extractedText, "utf-8"),
            "text/plain",
          );
        }
        const screenshot = await browser.takeScreenshot();
        allureReporter.addAttachment(
          `${label} — Screenshot`,
          Buffer.from(screenshot, "base64"),
          "image/png",
        );
      }
    }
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
