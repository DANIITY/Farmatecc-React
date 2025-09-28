// src/disableBackButton.js

export function disableBackButton(navigate) {
    const handlePopState = (e) => {
      e.preventDefault();
      navigate('/home'); // Redirect to the current page to prevent back navigation
    };
  
    window.history.replaceState(null, '', window.location.href);
    window.addEventListener('popstate', handlePopState);
  
    // Disable the back button in the browser
    const originalPushState = window.history.pushState;
    window.history.pushState = function (...args) {
      originalPushState.apply(window.history, args);
      window.history.go(1);
    };
  
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }
  
  export function disableBackButtonAlert() {
    const handleBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = ''; // This is necessary for Chrome to trigger the alert
    };
  
    window.addEventListener('beforeunload', handleBeforeUnload);
  
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }
  
  export function disableBackButtonHash(navigate) {
    const handleHashChange = () => {
      if (window.location.hash !== '#no-back') {
        window.location.hash = '#no-back';
        navigate('/home'); // Redirect to the current page to prevent back navigation
      }
    };
  
    window.location.hash = '#no-back';
    window.addEventListener('hashchange', handleHashChange);
  
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }
  
  export function disableBackButtonOnPopState(navigate) {
    const handlePopState = (e) => {
      e.preventDefault();
      navigate('/home'); // Redirect to the current page to prevent back navigation
    };
  
    window.onpopstate = handlePopState;
  
    return () => {
      window.onpopstate = null; // Reset the handler
    };
  }
  