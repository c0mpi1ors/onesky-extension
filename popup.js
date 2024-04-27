console.log("This is a popup!")
function injectTheScript() {
    // Wuery the active tab, which will be only one tab and inject the script in it.
    chrome.tabs.query({active: true, currentWindow: true}, tabs => {
        chrome.scripting.executeScript({target: {tabId: tabs[0].id}, files: ['resolve-one-item.js']})
    })
}

document.getElementById('resolve-one-item-button').addEventListener('click', injectTheScript)
