//console.log("This is a popup!")
function injectResoveOneItemScript() {
    // Wuery the active tab, which will be only one tab and inject the script in it.
    chrome.tabs.query({active: true, currentWindow: true}, tabs => {
        chrome.scripting.executeScript({target: {tabId: tabs[0].id}, files: ['resolve-one-item.js']})
    })
}
function injectResoveOnePageScript() {
    // Wuery the active tab, which will be only one tab and inject the script in it.
    chrome.tabs.query({active: true, currentWindow: true}, tabs => {
        chrome.scripting.executeScript({target: {tabId: tabs[0].id}, files: ['resolve-one-page.js']})
    })
}

function injectGoogleTranslateScript() {
   // Wuery the active tab, which will be only one tab and inject the script in it.
    chrome.tabs.query({active: true, currentWindow: true}, tabs => {
        chrome.scripting.executeScript({target: {tabId: tabs[0].id}, files: ['google-translate.js']})
    })
  //(async () => {
  //  const [tab] = await chrome.tabs.query({url: "https://translate.google.com/*"});
  //  const response = await chrome.tabs.sendMessage(tab.id, {"msg":"hello"});
  //  // do something with response here, not outside the function
  //  console.log(response);
  //})();
}

document.getElementById('resolve-one-item-button').addEventListener('click', injectResoveOneItemScript)
document.getElementById('resolve-one-page-button').addEventListener('click', injectResoveOnePageScript)
document.getElementById('google-translate-button').addEventListener('click', injectGoogleTranslateScript)

chrome.runtime.onMessage.addListener(
  function(request, sender, sendResponse) {
    (async () => {
      const [tab] = await chrome.tabs.query({url: "https://translate.google.com/*"});
      const response = await chrome.tabs.sendMessage(tab.id, {"msg":request.greeting});
      console.log(response);
      sendResponse({farewell: response.result});
    })();
    return true;
  }
);