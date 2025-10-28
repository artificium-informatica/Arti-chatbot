import { useEffect } from 'react';

/**
 * Hook for handling widget communication with parent window via postMessage
 * Used when the app is embedded as an iframe widget
 */
export function useWidgetCommunication() {
  useEffect(() => {
    // Check if we're inside an iframe
    const isInIframe = window.parent !== window;
    
    if (!isInIframe) {
      return;
    }

    // Get the parent origin from referrer
    const targetOrigin = document.referrer 
      ? new URL(document.referrer).origin 
      : null; // Do not fallback to wildcard; require explicit origin

    // Notify parent that widget is ready
    if (targetOrigin) {
      window.parent.postMessage(
        {
          type: 'widget-ready'
        },
        targetOrigin
      );
    } else {
      console.warn('Widget: Unable to determine parent origin, not sending widget-ready message.');
    }

    // Listen for messages from parent
    const handleMessage = (event: MessageEvent) => {
      // Validate origin - only accept from parent that embedded us
      if (document.referrer) {
        const expectedOrigin = new URL(document.referrer).origin;
        if (event.origin !== expectedOrigin) {
          console.warn('Widget: Rejected message from untrusted origin:', event.origin);
          return;
        }
      }
      
      if (!event.data || typeof event.data !== 'object') {
        return;
      }

      const { type, data } = event.data;

      switch (type) {
        case 'widget-state-change':
          // Handle widget state changes if needed
          if (data && typeof data.isOpen !== 'undefined') {
            console.log('Widget state changed:', data.isOpen ? 'open' : 'closed');
          }
          break;

        default:
          // Ignore unknown message types
          break;
      }
    };

    window.addEventListener('message', handleMessage);

    // Cleanup
    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);
}
