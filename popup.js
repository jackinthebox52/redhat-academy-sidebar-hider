document.addEventListener('DOMContentLoaded', function() {
  const toggleSwitch = document.getElementById('toggleSwitch');
  const status = document.getElementById('status');
  
  // Load current state
  browser.tabs.query({active: true, currentWindow: true}, function(tabs) {
    const tabId = tabs[0].id;
    
    // Get stored state for this tab
    browser.storage.local.get([`hidden_${tabId}`], function(result) {
      const isHidden = result[`hidden_${tabId}`] || false;
      updateToggleState(isHidden);
    });
  });
  
  // Handle toggle click
  toggleSwitch.addEventListener('click', function() {
    browser.tabs.query({active: true, currentWindow: true}, function(tabs) {
      const tabId = tabs[0].id;
      
      // Get current state
      browser.storage.local.get([`hidden_${tabId}`], function(result) {
        const currentState = result[`hidden_${tabId}`] || false;
        const newState = !currentState;
        
        // Save new state
        browser.storage.local.set({[`hidden_${tabId}`]: newState});
        
        // Send message to content script
        browser.tabs.sendMessage(tabId, {
          action: 'toggleElement',
          hide: newState
        });
        
        updateToggleState(newState);
        status.textContent = newState ? 'Element Hidden' : 'Element Visible';
      });
    });
  });
  
  function updateToggleState(isHidden) {
    if (isHidden) {
      toggleSwitch.classList.add('active');
    } else {
      toggleSwitch.classList.remove('active');
    }
  }
});