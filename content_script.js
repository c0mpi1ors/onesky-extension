console.log("This is content_script.js!")
function getElementByXpath(path) {
  return document.evaluate(path, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
}

var matchValue = getElementByXpath("/html/body/div[1]/div/main[2]/div/div[2]/div/div[1]/div/div/div[1]/div[1]/div/div[2]/accordion/div/div[2]/div/div[2]/div/div/div[1]/div/ol/li[1]/div/div/div/div[1]/div/div[1]/span")
console.log( matchValue.innerHTML );

