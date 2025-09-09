(function() {
  const XPATH = '/html/body/div[1]/div[2]/div/div';
  let targetElement = null;
  let originalDisplay = '';
  
  // Function to find element by XPath
  function getElementByXPath(xpath) {
    return document.evaluate(
      xpath,
      document,
      null,
      XPathResult.FIRST_ORDERED_NODE_TYPE,
      null
    ).singleNodeValue;
  }
  
  // Function to toggle element visibility
  function toggleElement(hide) {
    if (!targetElement) {
      targetElement = getElementByXPath(XPATH);
    }
    
    if (targetElement) {
      if (hide) {
        if (originalDisplay === '') {
          originalDisplay = window.getComputedStyle(targetElement).display;
        }
        targetElement.style.display = 'none';
      } else {
        targetElement.style.display = originalDisplay || '';
      }
    }
  }
  
  // Listen for messages from popup
  browser.runtime.onMessage.addListener(function(message, sender, sendResponse) {
    if (message.action === 'toggleElement') {
      toggleElement(message.hide);
      sendResponse({success: true});
    }
  });
  
  // Initialize on page load
  function initialize() {
    // Get current tab ID and check if element should be hidden
    browser.storage.local.get([`hidden_${window.location.href}`], function(result) {
      const shouldHide = result[`hidden_${window.location.href}`] || false;
      if (shouldHide) {
        toggleElement(true);
      }
    });
  }
  
  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize);
  } else {
    initialize();
  }
})();