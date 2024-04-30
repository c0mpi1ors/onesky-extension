console.log("This is content.js!")
function getElementByXpath(path) {
  return document.evaluate(path, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
}
chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
  console.log( request );
  //sendResponse({result: "nihao"});
  if (request.msg){
    var untranslatedText = request.msg
    var inputTextArea = getElementByXpath("/html/body/c-wiz/div/div[2]/c-wiz/div[2]/c-wiz/div[1]/div[2]/div[2]/c-wiz[1]/span/span/div/textarea");
    if (inputTextArea) {
      inputTextArea.innerHTML = untranslatedText;
      console.log( "inputTextArea = " + inputTextArea.innerHTML );
      inputTextArea.dispatchEvent(new Event('input', { bubbles: true }));
      setTimeout(function () {
        console.log( 'get result' );
        var outputTextSpan = getElementByXpath("/html/body/c-wiz/div/div[2]/c-wiz/div[2]/c-wiz/div[1]/div[2]/div[2]/c-wiz[2]/div[1]/div[6]/div/div[1]/span[1]/span/span");
        if (outputTextSpan) {
          console.log( "OutputTextSpan = " + outputTextSpan.innerHTML );
          sendResponse({result: outputTextSpan.innerHTML});
        }
      }, 1000);
      return true;
    }
  };
});
