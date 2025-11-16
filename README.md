# Chrome plugin for onesky with google translate assist

This is a simple chrome plugin for onesky. onesky is a company provide translated item management service for Qt product. This chrome plugin will extract items from onesky page and feed to google translate page then put result back into onesky page. It will be very helpful if we need translate 10+ thousands of words in few days.

![Architecture](arch.png)

## Run

* Enable develop mode in chrome;
* Install this plugin from folder in chrome extension page, and you will find a new icon in the extension bar on chrome;
* Open a new tab with an empty "google translate" page;
* Enter into onesky page and click extension icon to get a drop down;
* use "translate one" to translate the item in cursor, or use "translate one page" to translate all items in current page;


## Change Logs

### onesky-extension-0.1.0
* Create this extension and tested with onesky.