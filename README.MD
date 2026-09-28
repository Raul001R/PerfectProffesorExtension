<h1 align="center"><b>MyPerfectProfessorExtension</b></h1>

MyPerfectProfessorExtension is a browser extension that helps students register for classes. It pulls professor ratings and data from RateMyProfessors and shows them in a popup, so students don't have to keep switching tabs. This makes registering for classes faster and easier.

## Development Progress

### Stage 1

- Set up the extension popup.
- Created `content.js`, which:
  - Listens for `mouseup` events to capture the text the user highlights.
  - Listens for messages from the popup and replies with the highlighted text.
- Added a function in `popup.js` that asks `content.js` for the highlighted name and logs it to the console.
