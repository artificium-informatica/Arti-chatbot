import { useEffect } from 'react';

/**
 * Component that loads the widget.js script dynamically
 * This enables the chat widget on any page where it's included
 */
const WidgetScript = () => {
  useEffect(() => {
    // Check if script already exists
    const existingScript = document.getElementById('ai-chat-widget-script');
    if (existingScript) {
      return;
    }

    // Create script element
    const script = document.createElement('script');
    script.id = 'ai-chat-widget-script';
    script.src = '/widget.js';
    script.async = true;

    // Add script to document
    document.body.appendChild(script);

    // Cleanup function
    return () => {
      const scriptToRemove = document.getElementById('ai-chat-widget-script');
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
      // Also remove the widget button and container if they exist
      const button = document.getElementById('ai-chat-widget-button');
      const container = document.getElementById('ai-chat-widget-container');
      if (button) button.remove();
      if (container) container.remove();
    };
  }, []);

  return null;
};

export default WidgetScript;
