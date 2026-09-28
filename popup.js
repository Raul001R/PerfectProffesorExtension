async function passingMessage() {
const tabs = await chrome.tabs.query({ active: true, currentWindow: true});
const target = tabs[0].id;
const profName = await chrome.tabs.sendMessage(target,"need-name");
console.log(profName);
}

passingMessage();
