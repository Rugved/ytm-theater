const YTM = "https://music.youtube.com/";

// Tabs opened before the extension was installed/reloaded don't have the
// content script yet, so inject it on demand.
async function ensureInjected(tabId) {
  await chrome.scripting.insertCSS({ target: { tabId }, files: ["theater.css"] });
  await chrome.scripting.executeScript({ target: { tabId }, files: ["content.js"] });
}

async function toggle(tab) {
  if (!tab?.id || !tab.url?.startsWith(YTM)) return;
  const msg = { type: "ytm-theater-toggle" };
  try {
    await chrome.tabs.sendMessage(tab.id, msg);
  } catch {
    await ensureInjected(tab.id);
    await chrome.tabs.sendMessage(tab.id, msg);
  }
}

chrome.action.onClicked.addListener((tab) => toggle(tab).catch(console.error));

chrome.commands.onCommand.addListener(async (command) => {
  if (command !== "toggle-theater") return;
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  toggle(tab).catch(console.error);
});
