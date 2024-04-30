console.log("service-worker.js")
chrome.runtime.onMessage.addListener(
  function(request, sender, sendResponse) {
    (async () => {
      const [currentTab] = await chrome.tabs.query({active: true, currentWindow: true});
      console.log("currentTab:" + currentTab.id);
      const [tab] = await chrome.tabs.query({url: "https://translate.google.com/*"});
      console.log("targetTab:" + tab.id);
      chrome.tabs.update(tab.id, {selected: true});
      const response = await chrome.tabs.sendMessage(tab.id, {"msg":request.greeting});
      console.log(response);
      sendResponse({farewell: response.result});
      chrome.tabs.update(currentTab.id, {selected: true});
    })();
    return true;
  }
);