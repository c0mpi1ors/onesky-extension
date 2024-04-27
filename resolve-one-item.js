console.log("This is content_script.js!")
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
if (selectItem != null) {

  var content = getSubElementByXpath(selectItem, "./translate-string/div/form/div[2]/div[2]/os-tool-translate-string-fragments/div[2]/div[1]/div/div/div/os-tool-translate-string-fragment-to/div/div/textarea")
  if (content != null) {
    
    console.log( content.innerHTML );
    if (content.innerHTML.trim().length == 0) {
      var matchSpan = getElementByXpath("/html/body/div[1]/div/main[2]/div/div[2]/div/div[1]/div/div/div[1]/div[1]/div/div[2]/accordion/div/div[2]/div/div[2]/div/div/div[1]/div/ol/li[1]/div/div/div/div[1]/div/div[1]/span")
      if (matchSpan != null) {
        console.log( matchSpan.innerHTML );

        if (matchSpan.innerHTML == "100.00% match") {
          var translatedSpan = getElementByXpath("/html/body/div[1]/div/main[2]/div/div[2]/div/div[1]/div/div/div[1]/div[1]/div/div[2]/accordion/div/div[2]/div/div[2]/div/div/div[1]/div/ol/li[1]/div/div/div/div[2]/div/div[2]/span")
          console.log( translatedSpan.innerHTML );
          translatedSpan.click(function() { });
        }
      }
    }
  }
  setTimeout(function () {
    var content = getSubElementByXpath(selectItem, "./translate-string/div/form/div[2]/div[2]/os-tool-translate-string-fragments/div[2]/div[1]/div/div/div/os-tool-translate-string-fragment-to/div/div/textarea")
    console.log( content.innerHTML );
    if (content.innerHTML.trim().length > 0) {
      console.log( 'translate finished' );
    }
    var submitButton = getSubElementByXpath(selectItem, "./translate-string/div/form/div[2]/div[2]/os-tool-translate-string-fragments/div[2]/div[2]/div/div[2]/span[1]/span[3]/button")
    submitButton.click(function() { });

    setTimeout(function () {
      console.log( 'check dialog' );
      var dialog = getElementByXpath("/html/body/div[4]/div/div/div")
      if (dialog != null) {
        var cancelButton = getElementByXpath("/html/body/div[4]/div/div/div/div[3]/div/button[2]")
        if (cancelButton != null) {
          cancelButton.click(function() { });
        }
      }
    }, 1000);
  }, 1000);
}