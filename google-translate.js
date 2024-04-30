console.log("This is google-translate.js!")
function getElementByXpath(path) {
  return document.evaluate(path, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
}
function getSubElementByXpath(elem, path) {
  return document.evaluate(path, elem, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
}

function getSelectItem() {
  var itemListBody = getElementByXpath("/html/body/div[1]/div/main[2]/div/div[1]/ng-view/div[2]")
  //console.log(itemListBody.children)
  var itemArray = itemListBody.children
  for (i = 0; i < itemArray.length; i++) {
    var item = itemArray[i]
    //console.log(item);
    var itemBox = getSubElementByXpath(item, "./translate-string/div/form/div[2]")
    //console.log(itemBox);
    var color = getComputedStyle(itemBox, null).getPropertyValue("border-left-color")
    //console.log(color);
    var colorParts = color.match(/[\d.]+/g);
    //console.log(colorParts);
    if (colorParts.length == 3) {
      return item;
    }
  }
  return null
}

var selectItem = getSelectItem()
if (selectItem) {
  var englishContent = getSubElementByXpath(selectItem, "./translate-string/div/form/div[2]/div[2]/os-tool-translate-string-fragments/div[1]/div[1]/os-tool-translate-string-from-fragments/div/os-tool-translate-string-fragment-from/div")
  if (englishContent) {
    console.log( englishContent.innerHTML );
    if (englishContent.innerHTML.trim().length > 0) {
      (async () => {
        const response = await chrome.runtime.sendMessage({greeting: englishContent.innerHTML});
        // do something with response here, not outside the function
        console.log(response);
        var chineseContent = getSubElementByXpath(selectItem, "./translate-string/div/form/div[2]/div[2]/os-tool-translate-string-fragments/div[2]/div[1]/div/div/div/os-tool-translate-string-fragment-to/div/div/textarea")
        if (chineseContent) {
          chineseContent.value = response.farewell
          chineseContent.dispatchEvent(new Event('input', { bubbles: true }));
          console.log("updated :" + chineseContent.innerHTML);
        }
      })();
    }
  }
}