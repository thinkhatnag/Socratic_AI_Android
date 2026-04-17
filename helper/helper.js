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
export async function hideKeyboard() {
  if (await driver.isKeyboardShown()) {
    await driver.executeScript("mobile: hideKeyboard", []);
  }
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
export async function drag(elem) {
  await elem.dragAndDrop({ x: 379, y: 143 });

  // cdss
  //  .move({ duration: 0, x: 318, y: 772 })
  //   .down({ button: 0 })
  //   .move({ duration: 1000, x: 350, y: 124 })
  //   .up({ button: 0 })
  //   .perform();
  // notes
  // await driver.action('pointer')
  //   .move({ duration: 0, x: 379, y: 461 })
  //   .down({ button: 0 })
  //   .move({ duration: 1000, x: 379, y: 143 })
  //   .up({ button: 0 })
  //   .perform();
}



export async function verifyAndClick(element) {
  await verify(element);
  await element.click();
}
export async function restart() {
  const appId = process.env.BUNDLE_ID;
  await driver.execute("mobile: terminateApp", { appId });
  await driver.pause(2000);
  await driver.activateApp(appId);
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

export async function connection(t) {
  await driver.execute("mobile: setConnectivity", {
    wifi: t,
    airplaneMode: false,
  });
}
export async function swipe(direction, scrollElement) {
  const validDirections = ["up", "down", "left", "right"];
  // Resolve scroll element
  let element;
  element =
    typeof scrollElement === "string" ? await $(scrollElement) : scrollElement;
  await driver.execute("mobile: swipeGesture", {
    direction,
    duration: 1000,
    percent: 0.09,
  });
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
    percent: 0.5,
    scrollableElement,
  });
}
