
//uses eventlistener mouseup(captures when user releases a clicked mouse) to capture highlighted text with getSelection and stores it in profName
let profName; 
document.addEventListener("mouseup", () =>{    
    fullName = window.getSelection().toString().trim();
    profName = fullName
    if(profName.length > 0){
    console.log(profName);
    }   
})

// setting up function that HandlesMessages and only sends response if the message sent matches need-name
function handleMessages(message, sender, sendResponse) {
    if(message !== "need-name") return;
    if(!profName) return;   
    sendResponse(profName);
}   
//puts our handleMessages function into a listener chrome can use
chrome.runtime.onMessage.addListener(handleMessages);