//sends a message to content.js, content.js will respond with the the user's highlighted text, it is then logged into the console, then follows up by grabbing the ProfName
// element in the popup.html and writes the profName into it 
async function passingMessage() {
const tabs = await chrome.tabs.query({ active: true, currentWindow: true});
const target = tabs[0].id; 
const profName = await chrome.tabs.sendMessage(target,"need-name");
console.log(profName);
chrome.runtime.sendMessage(profName);
const myElement = document.getElementById("ProfName");
myElement.textContent = profName;
}

passingMessage();


