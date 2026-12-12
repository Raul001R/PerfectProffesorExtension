//sends a message to content.js, content.js will respond with the the user's highlighted text, it is then logged into the console, then follows up by grabbing the ProfName
// element in the popup.html and writes the profName into it 
async function passingMessage() {
const tabs = await chrome.tabs.query({ active: true, currentWindow: true});
const target = tabs[0].id; 
const profName = await chrome.tabs.sendMessage(target,"need-name");
console.log(profName);
const node = await chrome.runtime.sendMessage(profName);
const myElement1 = document.getElementById("ProfName");
myElement1.textContent = profName;
const Rating = node.avgRating;
const starsFill = document.getElementById("starsFill");
starsFill.style.width = (Rating / 5 * 100) + "%";
console.log(Rating);
const myElement2 = document.getElementById("Rating");
myElement2.textContent = Rating;
const Difficulty = node.avgDifficulty;
console.log(Difficulty);
const myElement3 = document.getElementById("Difficulty");
myElement3.textContent = Difficulty;
const wouldTakeAgain = node.wouldTakeAgainPercent.toFixed(2) + "%";
const myElement4 = document.getElementById("wouldTakeAgain")
myElement4.textContent = wouldTakeAgain;
}

passingMessage();


