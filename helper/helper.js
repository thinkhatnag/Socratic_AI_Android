import allureReporter from "@wdio/allure-reporter";

export async function verify(element) {
  await element?.waitForDisplayed({ timeout: 20000 });
}

export async function isExisting(element) {
  try {
    return await element.isDisplayed();
  } catch (error) {
    console.error("Error checking element visibility:", error);
    return false;
  }
}
export async function drag(elem) {
  await elem.dragAndDrop({ x: 379, y: 143 });

  //cdss
  //  .move({ duration: 0, x: 318, y: 772 })
  //   .down({ button: 0 })
  //   .move({ duration: 1000, x: 350, y: 124 })
  //   .up({ button: 0 })
  //   .perform();
  //notes
  // await driver.action('pointer')
  //   .move({ duration: 0, x: 379, y: 461 })
  //   .down({ button: 0 })
  //   .move({ duration: 1000, x: 379, y: 143 })
  //   .up({ button: 0 })
  //   .perform();
}

export async function validate(element) {
  try {
    await expect(element).toBeDisplayed();
    console.log(`element is displayed`);
  } catch (err) {
    console.error(`elament is NOT displayed`, err);
    throw err;
  }
}

export async function verifyAndClick(element) {
  await verify(element);
  await element.click();
}
export async function restart() {
  const bundleId = process.env.BUNDLE_ID;
  await driver.terminateApp(bundleId);
  await driver.activateApp(bundleId);
}

export async function waitForElement(element, timeout = 300000) {
  await element?.waitForDisplayed({ timeout });
}
export async function ElementVisible(elements) {
  for (const el of elements) {
    if ((await el.isExisting()) && (await el.isDisplayed())) {
      return;
    }
  }
  throw new Error("No expected section is visible");
}

export async function swipe(direction, scrollElement) {
  const validDirections = ["up", "down", "left", "right"];
  // Resolve scroll element
  let element;
  element =
    typeof scrollElement === "string" ? await $(scrollElement) : scrollElement;
  await driver.execute("mobile: swipe", {
    direction,
    duration: 1000,
    percent: 0.09,
  });
}

export async function aeroplaneModeOn() {
  await driver
    .action("pointer")
    .move({ duration: 0, x: 355, y: 22 })
    .down({ button: 0 })
    .move({ duration: 1000, x: 354, y: 720 })
    .up({ button: 0 })
    .perform();
  const airplaneModeBtn = await $("~com.apple.ControlCenter.Airplane");
  await airplaneModeBtn.click();

  await driver
    .action("pointer")
    .move({ duration: 0, x: 283, y: 790 })
    .down({ button: 0 })
    .pause(50)
    .up({ button: 0 })
    .perform();
}
export async function aeroplaneModeOff() {
  await driver
    .action("pointer")
    .move({ duration: 0, x: 355, y: 22 })
    .down({ button: 0 })
    .move({ duration: 1000, x: 354, y: 720 })
    .up({ button: 0 })
    .perform();
  const airplaneModeBtn = await $("~com.apple.ControlCenter.Airplane");
  await airplaneModeBtn.click();

  await driver
    .action("pointer")
    .move({ duration: 0, x: 283, y: 790 })
    .down({ button: 0 })
    .pause(50)
    .up({ button: 0 })
    .perform();
}
export async function findElement(direction, target, scrollable) {
  const validDirections = ["up", "down", "left", "right"];

  if (!validDirections.includes(direction)) {
    throw new Error(`Invalid direction: ${direction}`);
  }

  const targetElement = typeof target === "string" ? await $(target) : target;

  const scrollableElement =
    typeof scrollable === "string" ? await $(scrollable) : scrollable;

  await targetElement.scrollIntoView({
    direction,
    maxScrolls: 10,
    percent: 0.4,
    scrollableElement,
  });
}
export async function dataScanning(scrollableElementName) {
  const container = await $(scrollableElementName);

  const textViews = await container.$$(".//XCUIElementTypeTextView");

  const allScannedTexts = await Promise.all(
    textViews.map((tv) => tv.getText())
  );

  const filteredTexts = allScannedTexts.map((t) => t?.trim()).filter(Boolean);

  allureReporter.addAttachment(
    `Scanned Text - ${scrollableElementName}`,
    filteredTexts.length > 0
      ? filteredTexts.join("\n")
      : "No text found in the specified element",
    "text/plain"
  );

  return filteredTexts;
}
export async function getButtonCount(scrollableElementName) {
  const scrollView = await $(scrollableElementName);

  const buttons = await scrollView.$$(".//XCUIElementTypeButton");

  const buttonCount = buttons.length;

  console.log(`Button count: ${buttonCount}`);

  allureReporter.addAttachment(
    `Button Count - ${scrollableElementName}`,
    `Total buttons found: ${buttonCount}`,
    "text/plain"
  );

  return buttonCount;
}
