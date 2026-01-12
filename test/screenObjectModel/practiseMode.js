import {
  findElement,
  verifyAndClick,
  validate,
  verify,
  swipe,
  isExisting,
} from "../../helper/helper.js";
import BottomSheetScreen from "./bottomsheet.js";
import DashBoardPage from "./dashBoard.js";
import PreRecordingPage from "./preRecording.js";
import RecordingScreenPage from "./recordingScreen.js";
import FeedBackScreen from "./feedBack.js";

class PracticeModeScreen {
  // ---------- Top navigation ----------
  get dashBoardBtn() {
    return $("");
  }
  get assignmentsBtn() {
    return $("");
  }
  get searchField() {
    return $("");
  }
  get casesBtn() {
    return $("");
  }
  get circuitsBtn() {
    return $("");
  }
  get circuitsSearchField() {
    return $("");
  }

  // ---------- ScrollViews ----------
  get caseTypeScroollView() {
    return $("");
  }
  get practiceScrrenscroll() {
    return $("");
  }

  // ---------- Action buttons ----------
  get scoreCardBtn() {
    return $("");
  }
  get searchBtn() {
    return $("");
  }
  get filterBtn() {
    return $("");
  }
  get fullcaseBtn() {
    return $("");
  }
  get physicalDiognosisCasesBtn() {
    return $("");
  }
  get singStationCaseBtn() {
    return $("");
  }
  get playBtn() {
    return $("");
  }

  // ---------- Bottom sheet ----------
  get continueBtn() {
    return $("");
  }
  get discardAndRetakeBtn() {
    return $("");
  }
  get bottomSheetClose() {
    return $("");
  }
  get cancelBtn() {
    return $("");
  }
  get startCase() {
    return $("");
  }
  get openBottomsheet() {
    return $("");
  }
  get retakeBtn() {
    return $("");
  }

  // ---------- Sections ----------
  get focusedHistory() {
    return $("");
  }
  get physcicalExamination() {
    return $("");
  }
  get assessment() {
    return $("");
  }
  get diagnosticTests() {
    return $("");
  }
  get soapNote() {
    return $("");
  }

  // ---------- Checkbox ----------
  get checkboxSelected() {
    return $("");
  }
  get checkBoxUnselected() {
    return $("");
  }

  // ---------- Filters ----------
  get searchCancel() {
    return $("");
  }
  get clearSelectionBtn() {
    return $("");
  }
  get filterscrollView() {
    return $("");
  }
  get filterApplyBtn() {
    return $("");
  }
  get selectAllBtn() {
    return $("");
  }
  get adultReconstructiveOrthopedics() {
    return $("");
  }
  get allergy() {
    return $("");
  }
  get allergyOrImmunology() {
    return $("");
  }
  get anesthesiology() {
    return $("");
  }
  get cardiology() {
    return $("");
  }
  get cardiovascularSurgery() {
    return $("");
  }
  get colonAndRectalSurgery() {
    return $("");
  }
  get criticalCare() {
    return $("");
  }
  get dentistry() {
    return $("");
  }
  get dermatology() {
    return $("");
  }
  get diagnosticRadiology() {
    return $("");
  }
  get emergencyMedicine() {
    return $("");
  }
  get endocrinologyDiabetesAndMetabolism() {
    return $("");
  }
  get endodontist() {
    return $("");
  }
  get familyPractice() {
    return $("");
  }
  get footAndAnkleOrthopedics() {
    return $("");
  }
  get gastroenterology() {
    return $("");
  }
  get generalDentistry() {
    return $("");
  }
  get generalPractice() {
    return $("");
  }
  get geriatricMedicineIM() {
    return $("");
  }
  get gynecologicOncology() {
    return $("");
  }
  get gynecology() {
    return $("");
  }
  get hematology() {
    return $("");
  }
  get hematologyOrOncology() {
    return $("");
  }
  get hospitalist() {
    return $("");
  }
  get immunology() {
    return $("");
  }
  get infectiousDiseases() {
    return $("");
  }
  get infertility() {
    return $("");
  }
  get internalMedicine() {
    return $("");
  }
  get interventionalCardiology() {
    return $("");
  }
  get medicalOncology() {
    return $("");
  }
  get neonatology() {
    return $("");
  }
  get nephrology() {
    return $("");
  }
  get neurologicalSurgery() {
    return $("");
  }
  get neurology() {
    return $("");
  }
  get nuclearMedicine() {
    return $("");
  }
  get nutrition() {
    return $("");
  }
  get obstetrics() {
    return $("");
  }
  get obstetricsOrGynecology() {
    return $("");
  }
  get occupationalMedicine() {
    return $("");
  }
  get ophthalmology() {
    return $("");
  }
  get optometrist() {
    return $("");
  }
  get oralAndMaxillofacialPathology() {
    return $("");
  }
  get oralSurgery() {
    return $("");
  }
  get orthodontics() {
    return $("");
  }
  get otolaryngology() {
    return $("");
  }
  get painMedicine() {
    return $("");
  }
  get pathology() {
    return $("");
  }
  get pediatricCardiology() {
    return $("");
  }
  get pediatricDermatology() {
    return $("");
  }
  get pediatricOrthopaedicSurgery() {
    return $("");
  }
  get pediatrics() {
    return $("");
  }
  get pedodontist() {
    return $("");
  }
  get periodontics() {
    return $("");
  }
  get physicalMedicineAndRehabilitation() {
    return $("");
  }
  get plasticSurgery() {
    return $("");
  }
  get podiatry() {
    return $("");
  }
  get pReview_Of_Systemsthodontist() {
    return $("");
  }
  get psychiatry() {
    return $("");
  }
  get pulmonaryMedicine() {
    return $("");
  }
  get radiationOncology() {
    return $("");
  }
  get radiology() {
    return $("");
  }
  get reproductiveEndocrinology() {
    return $("");
  }
  get rheumatology() {
    return $("");
  }
  get spineSurgery() {
    return $("");
  }
  get sportsMedicine() {
    return $("");
  }
  get surgeryGeneral() {
    return $("");
  }
  get surgicalOncology() {
    return $("");
  }
  get urology() {
    return $("");
  }
  get vascularSurgery() {
    return $("");
  }
  get singleScrollView() {
    return $("");
  }

  // ---------- All methods exactly as original ----------
  async getRandomSpecialty() {
    await BottomSheetScreen.openBottomsheet.click();
    const scrollView = await $("");
    await scrollView.waitForDisplayed({ timeout: 5000 });
    const buttons = await scrollView.$$("");
    if (buttons.length === 0) {
      throw new Error("No buttons found inside the ScrollView!");
    }
    const randomIndex = Math.floor(Math.random() * buttons.length);
    const button = buttons[randomIndex];
    await findElement("up", button, scrollView);
    const text = await button.getAttribute("name");
    await button.click();
    console.log(
      `Clicked button index ${text} inside the ScrollView ${randomIndex}`
    );
    return text;
  }

  async selectRandomStation() {
    const scrollView = await $("");
    await scrollView.waitForDisplayed({ timeout: 5000 });
    const buttons = await scrollView.$$("");
    if (buttons.length === 0) {
      throw new Error("No buttons found inside the ScrollView!");
    }
    const randomIndex = Math.floor(Math.random() * buttons.length);
    const button = buttons[randomIndex];
    if (!(await isExisting(button))) {
      await findElement("up", button, this.singleScrollView);
    }
    await button.click();
    console.log(`Clicked button index ${randomIndex} inside the ScrollView`);
    return button;
  }

  async getAllStationNames() {
    const scrollView = await $("");
    await scrollView.waitForDisplayed({ timeout: 5000 });
    const buttons = await scrollView.$$("");
    if (buttons.length === 0) {
      throw new Error("No stations found inside the ScrollView");
    }
    const stationNames = [];
    for (const button of buttons) {
      const name = await button.getAttribute("name");
      if (name) {
        stationNames.push(name);
      }
    }
    console.log(`Total stations found: ${stationNames.length}`);
    return stationNames;
  }

  async executeFlowForAllStations(time) {
    const stationNames = await this.getAllStationNames();
    const executedStations = new Set();
    let executedCount = 0;

    for (const stationName of stationNames) {
      if (executedStations.has(stationName)) {
        console.log(`Skipping already executed station: ${stationName}`);
        continue;
      }

      console.log(`Starting flow for station: ${stationName}`);

      const stationBtn = await $("");
      if (!(await stationBtn.isDisplayed())) {
        await findElement("up", stationBtn, this.singleScrollView);
      }

      await stationBtn.click();

      await this.playBtn.click();
      await findElement(
        "up",
        PreRecordingPage.startCaseBtn,
        PreRecordingPage.preRecordingScreenScrollView
      );
      await PreRecordingPage.startCaseBtn.click();
      await PreRecordingPage.handelCaseContext();
      await RecordingScreenPage.verifySesseccionbegin();
      await RecordingScreenPage.verifyConversationType();
      await RecordingScreenPage.startConversation(time);
      await RecordingScreenPage.endStationScenario(time);
      await FeedBackScreen.feedbackScreenFlow();
      await FeedBackScreen.backNavigationToDashBoard();
      await validate(DashBoardPage.hamburger);

      executedStations.add(stationName);
      executedCount++;
      console.log(`Completed ${executedCount}/${stationNames.length} stations`);
    }

    console.log(`All stations executed. Total count: ${executedCount}`);
  }

  get startCircuitBtn() {
    return $("");
  }

  async selectSingleStation() {
    await findElement(
      "left",
      this.singStationCaseBtn,
      this.caseTypeScroollView
    );
    await this.singStationCaseBtn.click();
    await this.selectRandomStation();
    await this.playBtn.click();
  }

  async selectPD() {
    await verifyAndClick(this.physicalDiognosisCasesBtn);
    await verifyAndClick(this.playBtn);
  }

  async selectFullCase() {
    await swipe("right", this.caseTypeScroollView);
    await verifyAndClick(this.fullcaseBtn);
    await verifyAndClick(this.playBtn);
  }

  async filterFunctinality(count) {
    const max = 3;
    count = count ?? Math.floor(Math.random() * max) + 1;

    for (let i = 0; i < count; i++) {
      await this.filterBtn.click();
      await this.searchField.click();
      const filtereElement = await this.getRandomSpecialty();
      await this.searchField.setValue(filtereElement);
      const el = await $("");
      await verifyAndClick(el);
      await this.searchField.clearValue();
      await this.filterApplyBtn.click();
      if (await isExisting(this.nocaseFounDTxt)) {
        console.error(
          "No cases found for the selected filter. Clearing selection and trying another filter."
        );
        await this.filterBtn.click();
        await verifyAndClick(this.clearSelectionBtn);
        await this.searchField.clearValue();
        continue;
      }
    }
  }

  async selectFilter(count) {
    await verifyAndClick(this.filterBtn);
    await verifyAndClick(this.selectAllBtn);
    await verifyAndClick(this.clearSelectionBtn);
    await this.elementSelected(count);
  }

  async selectCircuit() {
    await verifyAndClick(this.circuitsBtn);
    const count = await BottomSheetScreen.handlecircuits();
    return count;
  }

  async FullcaseFlow(time) {
    await DashBoardPage.practiseBtn.click();
    await this.selectFullCase();
    await BottomSheetScreen.handleCase();
    await findElement(
      "up",
      PreRecordingPage.startCaseBtn,
      PreRecordingPage.preRecordingScreenScrollView
    );
    await PreRecordingPage.startCaseBtn();
    await PreRecordingPage.handelCaseContext();
    await RecordingScreenPage.verifySesseccionbegin();
    await RecordingScreenPage.verifyConversationType();
    await RecordingScreenPage.startConversation(time);
  }

  async PDCaseFlow(time) {
    await DashBoardPage.practiseBtn.click();
    await this.selectPD();
    await BottomSheetScreen.handleCase();
    await findElement(
      "up",
      PreRecordingPage.startCaseBtn,
      PreRecordingPage.preRecordingScreenScrollView
    );
    await PreRecordingPage.startCaseBtn();
    await PreRecordingPage.handelCaseContext();
    await RecordingScreenPage.verifySesseccionbegin();
    await RecordingScreenPage.verifyConversationType();
    await RecordingScreenPage.startConversation(time);
  }

  async singleStationFlow(time) {
    await DashBoardPage.practiseBtn.click();
    await this.selectSingleStation();
    await findElement(
      "up",
      PreRecordingPage.startCaseBtn,
      PreRecordingPage.preRecordingScreenScrollView
    );
    await PreRecordingPage.startCaseBtn();
    await PreRecordingPage.handelCaseContext();
    await RecordingScreenPage.verifySesseccionbegin();
    await RecordingScreenPage.verifyConversationType();
    await RecordingScreenPage.startConversation(time);
  }

  async circitsFlow(time) {
    await DashBoardPage.practiseBtn.click();
    await this.circuitsBtn.click();
    const count = await this.selectCircuit();
    await PreRecordingPage.scrollVerification();
    await PreRecordingPage.startCaseBtn.click();
    await PreRecordingPage.handelCaseContext();
    await RecordingScreenPage.verifySesseccionbegin();
    await RecordingScreenPage.verifyConversationType();
    await RecordingScreenPage.startConversation(time);
    return count;
  }
}

export default new PracticeModeScreen();
