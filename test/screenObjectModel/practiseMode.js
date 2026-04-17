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
    return $(
      `android=//androidx.compose.ui.platform.ComposeView/android.view.View/android.view.View[1]/android.view.View[2]/android.view.View[1]`,
    );
  }
  get practiseModeTitle() {
    return $(`(//android.widget.TextView[@text="Practice"])[2]`);
  }
  get searchBtn() {
    return $(
      `//androidx.compose.ui.platform.ComposeView/android.view.View/android.view.View[1]/android.view.View[1]/android.view.View/android.view.View/android.view.View[1]/android.view.View[2]`,
    );
  }
  get searchFieldBtn() {
    return $(`android=//android.widget.EditText/android.view.View[1]`);
  }
  get searchCancelBtn() {
    return $(`~Close search`);
  }
  get selectAllBtn() {
    return $(`android=new UiSelector().text("Select All")`);
  }
  get searchEditField() {
    return $(`android =new UiSelector().className("android.widget.EditText")`);
  }
  get casesBtn() {
    return $(`android=new UiSelector().text("Cases")`);
  }
  get circuitsBtn() {
    return $(`android=new UiSelector().text("Circuits")`);
  }
  get circuitsSearchField() {
    return $(`android=new UiSelector().className("android.widget.EditText")`);
  }

  // ---------- ScrollViews ----------
  get caseTypeScroollView() {
    return $(
      `//androidx.compose.ui.platform.ComposeView/android.view.View/android.view.View[1]/android.view.View[1]/android.view.View/android.view.View/android.view.View[2]/android.view.View/android.view.View[2]/android.view.View[1]`,
    );
  }
  get practiceScrrenscroll() {
    return $(
      `//androidx.compose.ui.platform.ComposeView/android.view.View/android.view.View[1]/android.view.View[1]/android.view.View/android.view.View/android.view.View[2]/android.view.View/android.view.View[2]/android.view.View[2]`,
    );
  }

  get fullcaseBtn() {
    return $(`android=new UiSelector().text("Full Cases")`);
  }
  get physicalDiognosisCasesBtn() {
    return $(`android=new UiSelector().text("Physical Diagnosis")`);
  }
  get singStationCaseBtn() {
    return $(`android=new UiSelector().text("Single Station Cases")`);
  }
  get playBtn() {
    return $(`(//android.view.View[@content-desc="Play"])[1]`);
  }

  // ---------- Bottom sheet ----------
  get continueBtn() {
    return $(`android=new UiSelector().text("Continue")`);
  }
  get discardAndRetakeBtn() {
    return $(`android=new UiSelector().text("Discard & Retake")`);
  }
  get bottomSheetClose() {
    return $(`android=new UiSelector().text("X")`);
  }
  get cancelBtn() {
    return $(`android=new UiSelector().text("X")`);
  }
  get startCase() {
    return $(`android=new UiSelector().text("Start Case")`);
  }

  get retakeBtn() {
    return $(`android=new UiSelector().text("Retake")`);
  }

  // ---------- Sections ----------
  get focusedHistory() {
    return $(`android=new UiSelector().text("Focused History")`);
  }
  get physcicalExamination() {
    return $(`android=new UiSelector().text("Physical Examination")`);
  }
  get assessment() {
    return $(`android=new UiSelector().text("Assessment")`);
  }
  get diagnosticTests() {
    return $(`android=new UiSelector().text("Diagnostic Tests")`);
  }
  get soapNote() {
    return $(`android=new UiSelector().text("SOAP Note")`);
  }
  get professionalisms() {
    return $(`android=new UiSelector().text("Professionalism")`);
  }
  get patientEducation() {
    return $(`android=new UiSelector().text("Patient Education")`);
  }
  get procesures() {
    return $(`android=new UiSelector().text("Procedures")`);
  }

  // ---------- Checkbox ----------
  get checkboxSelected() {
    return $(`android=`);
  }
  async checktheElement(element) {
    await element.click();
  }
  get checkBoxUnselected() {
    return $(
      `android=new UiSelector().className("android.widget.CheckBox").instance(0)`,
    );
  }

  // ---------- Filters ----------
  get filterBtn() {
    return $(
      `//androidx.compose.ui.platform.ComposeView/android.view.View/android.view.View[1]/android.view.View[1]/android.view.View/android.view.View/android.view.View[1]/android.view.View[3]`,
    );
  }
  get filtersearchCancel() {
    return $(
      `//android.view.ViewGroup/android.view.View/android.view.View/android.view.View/android.view.View[2]/android.view.View/android.view.View[2]/android.view.View[1]`,
    );
  }
  get clearSelectionBtn() {
    return $(`android=new UiSelector().text("Clear Selection")`);
  }
  get filterscrollView() {
    return $(
      `//android.view.ViewGroup/android.view.View/android.view.View/android.view.View/android.view.View[2]/android.view.View/android.view.View[2]/android.view.View[3]`,
    );
  }
  get filterApplyBtn() {
    return $(`android=new UiSelector().className("android.widget.Button")`);
  }

  get adultReconstructiveOrthopedics() {
    return $(
      `android=new UiSelector().text("Adult Reconstructive Orthopedics")`,
    );
  }
  get allergy() {
    return $(`android=new UiSelector().text("Allergy")`);
  }
  get allergyOrImmunology() {
    return $(`android=new UiSelector().text("Allergy Or Immunology")`);
  }
  get anesthesiology() {
    return $(`android=new UiSelector().text("Anesthesiology")`);
  }
  get cardiology() {
    return $(`android=new UiSelector().text("Cardiology")`);
  }
  get cardiovascularSurgery() {
    return $(`android=new UiSelector().text("Cardiovascular Surgery")`);
  }
  get colonAndRectalSurgery() {
    return $(`android=new UiSelector().text("Colon And Rectal Surgery")`);
  }
  get criticalCare() {
    return $(`android=new UiSelector().text("Critical Care")`);
  }
  get dentistry() {
    return $(`android=new UiSelector().text("Dentistry")`);
  }
  get dermatology() {
    return $(`android=new UiSelector().text("Dermatology")`);
  }
  get diagnosticRadiology() {
    return $(`android=new UiSelector().text("Diagnostic Radiology")`);
  }
  get emergencyMedicine() {
    return $(`android=new UiSelector().text("Emergency Medicine")`);
  }
  get endocrinologyDiabetesAndMetabolism() {
    return $(
      `android=new UiSelector().text("Endocrinology Diabetes And Metabolism")`,
    );
  }
  get endodontist() {
    return $(`android=new UiSelector().text("Endodontist")`);
  }
  get familyPractice() {
    return $(`android=new UiSelector().text("Family Practice")`);
  }
  get footAndAnkleOrthopedics() {
    return $(`android=new UiSelector().text("Foot And Ankle Orthopedics")`);
  }
  get gastroenterology() {
    return $(`android=new UiSelector().text("Gastroenterology")`);
  }
  get generalDentistry() {
    return $(`android=new UiSelector().text("General Dentistry")`);
  }
  get generalPractice() {
    return $(`android=new UiSelector().text("General Practice")`);
  }
  get geriatricMedicineIM() {
    return $(`android=new UiSelector().text("Geriatric Medicine IM")`);
  }
  get gynecologicOncology() {
    return $(`android=new UiSelector().text("Gynecologic Oncology")`);
  }
  get gynecology() {
    return $(`android=new UiSelector().text("Gynecology")`);
  }
  get hematology() {
    return $(`android=new UiSelector().text("Hematology")`);
  }
  get hematologyOrOncology() {
    return $(`android=new UiSelector().text("Hematology Or Oncology")`);
  }
  get hospitalist() {
    return $(`android=new UiSelector().text("Hospitalist")`);
  }
  get immunology() {
    return $(`android=new UiSelector().text("Immunology")`);
  }
  get infectiousDiseases() {
    return $(`android=new UiSelector().text("Infectious Diseases")`);
  }
  get infertility() {
    return $(`android=new UiSelector().text("Infertility")`);
  }
  get internalMedicine() {
    return $(`android=new UiSelector().text("Internal Medicine")`);
  }
  get interventionalCardiology() {
    return $(`android=new UiSelector().text("Interventional Cardiology")`);
  }
  get medicalOncology() {
    return $(`android=new UiSelector().text("Medical Oncology")`);
  }
  get neonatology() {
    return $(`android=new UiSelector().text("Neonatology")`);
  }
  get nephrology() {
    return $(`android=new UiSelector().text("Nephrology")`);
  }
  get neurologicalSurgery() {
    return $(`android=new UiSelector().text("Neurological Surgery")`);
  }
  get neurology() {
    return $(`android=new UiSelector().text("Neurology")`);
  }
  get nuclearMedicine() {
    return $(`android=new UiSelector().text("Nuclear Medicine")`);
  }
  get nutrition() {
    return $(`android=new UiSelector().text("Nutrition")`);
  }
  get obstetrics() {
    return $(`android=new UiSelector().text("Obstetrics")`);
  }
  get obstetricsOrGynecology() {
    return $(`android=new UiSelector().text("Obstetrics Or Gynecology")`);
  }
  get occupationalMedicine() {
    return $(`android=new UiSelector().text("Occupational Medicine")`);
  }
  get ophthalmology() {
    return $(`android=new UiSelector().text("Ophthalmology")`);
  }
  get optometrist() {
    return $(`android=new UiSelector().text("Optometrist")`);
  }
  get oralAndMaxillofacialPathology() {
    return $(
      `android=new UiSelector().text("Oral And Maxillofacial Pathology")`,
    );
  }
  get oralSurgery() {
    return $(`android=new UiSelector().text("Oral Surgery")`);
  }
  get orthodontics() {
    return $(`android=new UiSelector().text("Orthodontics")`);
  }
  get otolaryngology() {
    return $(`android=new UiSelector().text("Otolaryngology")`);
  }
  get painMedicine() {
    return $(`android=new UiSelector().text("Pain Medicine")`);
  }
  get pathology() {
    return $(`android=new UiSelector().text("Pathology")`);
  }
  get pediatricCardiology() {
    return $(`android=new UiSelector().text("Pediatric Cardiology")`);
  }
  get pediatricDermatology() {
    return $(`android=new UiSelector().text("Pediatric Dermatology")`);
  }
  get pediatricOrthopaedicSurgery() {
    return $(`android=new UiSelector().text("Pediatric Orthopaedic Surgery")`);
  }
  get pediatrics() {
    return $(`android=new UiSelector().text("Pediatrics")`);
  }
  get pedodontist() {
    return $(`android=new UiSelector().text("Pedodontist")`);
  }
  get periodontics() {
    return $(`android=new UiSelector().text("Periodontics")`);
  }
  get physicalMedicineAndRehabilitation() {
    return $(
      `android=new UiSelector().text("Physical Medicine And Rehabilitation")`,
    );
  }
  get plasticSurgery() {
    return $(`android=new UiSelector().text("Plastic Surgery")`);
  }
  get podiatry() {
    return $(`android=new UiSelector().text("Podiatry")`);
  }
  get pReview_Of_Systemsthodontist() {
    return $(`android=new UiSelector().text("Prosthodontist")`);
  }
  get psychiatry() {
    return $(`android=new UiSelector().text("Psychiatry")`);
  }
  get pulmonaryMedicine() {
    return $(`android=new UiSelector().text("Pulmonary Medicine")`);
  }
  get radiationOncology() {
    return $(`android=new UiSelector().text("Radiation Oncology")`);
  }
  get radiology() {
    return $(`android=new UiSelector().text("Radiology")`);
  }
  get reproductiveEndocrinology() {
    return $(`android=new UiSelector().text("Reproductive Endocrinology")`);
  }
  get rheumatology() {
    return $(`android=new UiSelector().text("Rheumatology")`);
  }
  get spineSurgery() {
    return $(`android=new UiSelector().text("Spine Surgery")`);
  }
  get sportsMedicine() {
    return $(`android=new UiSelector().text("Sports Medicine")`);
  }
  get surgeryGeneral() {
    return $(`android=new UiSelector().text("Surgery General")`);
  }
  get surgicalOncology() {
    return $(`android=new UiSelector().text("Surgical Oncology")`);
  }
  get urology() {
    return $(`android=new UiSelector().text("Urology")`);
  }
  get vascularSurgery() {
    return $(`android=new UiSelector().text("Vascular Surgery")`);
  }
  get singleScrollView() {
    return $(
      `android=new UiScrollable(new UiSelector().scrollable(true).instance(0))`,
    );
  }

  // ---------- All methods exactly as original ----------
  async creditsUsed() {
    const requiredCredits = await $(
      '//android.widget.TextView[@text="AI Credits :"]/following-sibling::android.widget.TextView[1]',
    );
    const value = await requiredCredits.getText();
    console.log("Required Credits:", value);
    return value;
  }
  async getRandomSpecialty() {
    const scrollView = await $(
      `//android.view.ViewGroup/android.view.View/android.view.View/android.view.View/android.view.View[2]/android.view.View/android.view.View[2]/android.view.View[3]`,
    );
    await scrollView.waitForDisplayed({ timeout: 5000 });
    const buttons = await scrollView.$$(
      `//android.view.ViewGroup/android.view.View/android.view.View/android.view.View/android.view.View[2]/android.view.View/android.view.View[2]/android.view.View[3]/android.view.View`,
    );
    if (buttons.length === 0) {
      throw new Error("No buttons found inside the ScrollView!");
    }
    const randomIndex = Math.floor(Math.random() * buttons.length);
    const button = buttons[randomIndex];
    await findElement("up", button, scrollView);
    const text = await button.getAttribute("name");
    await button.click();
    console.log(
      `Clicked button index ${text} inside the ScrollView ${randomIndex}`,
    );
    return text;
  }

  async selectRandomStation() {
    const scrollView = await $(
      `//androidx.compose.ui.platform.ComposeView/android.view.View/android.view.View[1]/android.view.View[1]/android.view.View/android.view.View/android.view.View[2]/android.view.View/android.view.View[2]/android.view.View[2]`,
    );
    await scrollView.waitForDisplayed({ timeout: 5000 });
    const buttons = await scrollView.$$(
      `//androidx.compose.ui.platform.ComposeView/android.view.View/android.view.View[1]/android.view.View[1]/android.view.View/android.view.View/android.view.View[2]/android.view.View/android.view.View[2]/android.view.View[2]/android.view.View`,
    );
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
    const scrollView = await $(
      `android=//android.view.ViewGroup/android.view.View/android.view.View/android.view.View/android.view.View[2]/android.view.View/android.view.View[2]/android.view.View[3]`,
    );
    await scrollView.waitForDisplayed({ timeout: 5000 });
    const buttons = await scrollView.$$(
      `//androidx.compose.ui.platform.ComposeView/android.view.View/android.view.View[1]/android.view.View[1]/android.view.View/android.view.View/android.view.View[2]/android.view.View/android.view.View[2]/android.view.View[2]/android.view.View`,
    );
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

      const stationBtn = await $(`android=`);
      if (!(await stationBtn.isDisplayed())) {
        await findElement("up", stationBtn, this.singleScrollView);
      }

      await stationBtn.click();

      await this.playBtn.click();
      await findElement(
        "up",
        PreRecordingPage.startCaseBtn,
        PreRecordingPage.preRecordingScreenScrollView,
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
    return $(`(//android.widget.TextView[@text="Start Circuit"])[2]`);
  }

  async selectSingleStation() {
    await findElement(
      "left",
      this.singStationCaseBtn,
      this.caseTypeScroollView,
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
      await this.searchEditField.setValue(filtereElement);
      const el = await $(`android=new UiSelector().text${filtereElement}`);
      await verifyAndClick(el);
      await this.searchEditField.clearValue();
      await this.filterApplyBtn.click();
      if (await isExisting(this.nocaseFounDTxt)) {
        console.error(
          "No cases found for the selected filter. Clearing selection and trying another filter.",
        );
        await this.filterBtn.click();
        await verifyAndClick(this.clearSelectionBtn);
        await this.searchEditFieldx.clearValue();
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
  async selectStationByName(stationName) {
    const scrollView = await $(
      `//androidx.compose.ui.platform.ComposeView/android.view.View/android.view.View[1]/android.view.View[1]/android.view.View/android.view.View/android.view.View[2]/android.view.View/android.view.View[2]/android.view.View[2]`,
    );
    await scrollView.waitForDisplayed({ timeout: 5000 });

    const stationBtn = await $(``);

    if (!(await stationBtn.isDisplayed())) {
      await findElement("up", stationBtn, this.singleScrollView);
    }
    await stationBtn.click();
    console.log(`Selected station: ${stationName}`);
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
      PreRecordingPage.preRecordingScreenScrollView,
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
      PreRecordingPage.preRecordingScreenScrollView,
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
      PreRecordingPage.preRecordingScreenScrollView,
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
