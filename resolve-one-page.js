function getElementByXpath(path) {
  return document.evaluate(path, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
}
function getSubElementByXpath(elem, path) {
  return document.evaluate(path, elem, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
}

function getItemCount() {
  var itemListBody = getElementByXpath("/html/body/div[1]/div/main[2]/div/div[1]/ng-view/div[2]")
  return itemListBody.children.length;
}

function getItemTextArea(itemIndex) {
  var xpath = "/html/body/div[1]/div/main[2]/div/div[1]/ng-view/div[2]/div[" + itemIndex + "]/translate-string/div/form/div[2]/div[2]/os-tool-translate-string-fragments/div[2]/div[1]/div/div/div/os-tool-translate-string-fragment-to/div/div/textarea";
  console.log( xpath );
  return getElementByXpath(xpath);
}

function getItemSubmitButton(itemIndex) {
  var xpath = "/html/body/div[1]/div/main[2]/div/div[1]/ng-view/div[2]/div[" + itemIndex + "]/translate-string/div/form/div[2]/div[2]/os-tool-translate-string-fragments/div[2]/div[2]/div/div[2]/span[1]/span[3]/button";
  console.log( xpath );
  return getElementByXpath(xpath);
}

function getItemStatus(itemIndex) {
  var xpath = "/html/body/div[1]/div/main[2]/div/div[1]/ng-view/div[2]/div[" + itemIndex + "]/translate-string/div/form/div[1]/div/div[1]/div[1]/span[2]";
  console.log( xpath );
  var item = getElementByXpath(xpath);
  console.log( item );
  var tooltip = item.getAttribute("tooltip");
  console.log( tooltip );
  return tooltip;
}

function clickRightFullMatchedTranslatedContent() {
  var matchSpan = getElementByXpath("/html/body/div[1]/div/main[2]/div/div[2]/div/div[1]/div/div/div[1]/div[1]/div/div[2]/accordion/div/div[2]/div/div[2]/div/div/div[1]/div/ol/li[1]/div/div/div/div[1]/div/div[1]/span")
  if (matchSpan != null) {
    console.log( matchSpan.innerHTML );
    if (matchSpan.innerHTML == "100.00% match") {
      var translatedSpan = getElementByXpath("/html/body/div[1]/div/main[2]/div/div[2]/div/div[1]/div/div/div[1]/div[1]/div/div[2]/accordion/div/div[2]/div/div[2]/div/div/div[1]/div/ol/li[1]/div/div/div/div[2]/div/div[2]/span")
      console.log( translatedSpan.innerHTML );
      translatedSpan.click(function() { });
      return true
    }
  }
  return false
}

function resolveItem(itemIndex) {
  console.log( "resolve item : " + itemIndex);
  var itemStatus = getItemStatus(itemIndex);
  if (itemStatus == "Not Translated") {
    var content = getItemTextArea(itemIndex);
    if (content != null) {
      console.log( content.innerHTML );
      if (content.innerHTML.trim().length == 0) {
        content.click(function() { });
        setTimeout(function () {
          console.log( "select item : " + itemIndex);
          if (clickRightFullMatchedTranslatedContent() == true) {
            setTimeout(function () {
              console.log( "item : "  + itemIndex + " 100% match, so use it as translation.");
              var content = getItemTextArea(itemIndex);
              console.log( content.innerHTML );
              if (content.innerHTML.trim().length > 0) {
                console.log( 'translate finished' );
              }
              var submitButton = getItemSubmitButton(itemIndex);
              submitButton.click(function() { });
              
              setTimeout(function () {
                console.log( "item : "  + itemIndex + " submitted.");
                console.log( 'check dialog' );
                var dialog = getElementByXpath("/html/body/div[4]/div/div/div")
                if (dialog != null) {
                  var cancelButton = getElementByXpath("/html/body/div[4]/div/div/div/div[3]/div/button[2]");
                  if (cancelButton != null) {
                    cancelButton.click(function() { });
                  }
                }
                
              }, 1000);
            }, 1000);
          }
        }, 1000);
      }
    }
  }
}

var itemProcessTimer = 0;
var currentItemIndex = 1;
var itemCount = getItemCount();

var itemProcessTimerHandler = function () {
  if (currentItemIndex <= itemCount) {
    resolveItem(currentItemIndex);
    currentItemIndex = currentItemIndex + 1;
    itemProcessTimer = setTimeout(itemProcessTimerHandler, 5000 );
  }
};

itemProcessTimerHandler();

