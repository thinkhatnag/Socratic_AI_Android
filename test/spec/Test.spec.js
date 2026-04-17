import BottomSheetScreen from "../screenObjectModel/bottomsheet.js";
import RecordingScreenPage from "../screenObjectModel/recordingScreen.js";
import DashBoardPage from "../screenObjectModel/dashBoard.js";
it("testing ", async () => {
const requiredCredits = await $('//android.widget.TextView[@text="AI Credits :"]/following-sibling::android.widget.TextView[1]');
const value = await requiredCredits.getText();
console.log("Required Credits:", value);
});
