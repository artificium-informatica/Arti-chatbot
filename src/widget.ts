/**
 * AI Chat Widget Launcher
 * Embeddable chat widget that loads in an iframe
 * Usage: <script src="https://your-domain.netlify.app/widget.js"></script>
 */

(function() {
  'use strict';
  
  // Default configuration from environment variables (injected at build time)
  const defaultConfig = {
    position: import.meta.env.VITE_WIDGET_POSITION || 'bottom-right',
    buttonPhoto: import.meta.env.VITE_CHATBOT_ICON || 'Arti_icon.png',
    buttonSubtitle: import.meta.env.VITE_WIDGET_BUTTON_SUBTITLE || 'Our Intelligent Assistant is ready to help you!',
    buttonCta: import.meta.env.VITE_WIDGET_BUTTON_CTA || 'Ask Arti',
    widgetUrl: '', // Will be set to current origin
    startOpen: false,
    zIndex: 999999,
    width: parseInt(import.meta.env.VITE_WIDGET_WIDTH || '400'),
    height: parseInt(import.meta.env.VITE_WIDGET_HEIGHT || '600'),
  };
  
  // Merge with user config if provided
  type AIChatWidgetWindow = Window & { AIChatWidgetConfig?: Record<string, unknown>, AIChatWidget?: AIChatWidgetAPI };
  const config = Object.assign({}, defaultConfig, (window as AIChatWidgetWindow).AIChatWidgetConfig || {});
  
  // Set widget URL to current script's origin
  if (!config.widgetUrl) {
    const scriptTag = document.currentScript as HTMLScriptElement;
    if (scriptTag && scriptTag.src) {
      // Classic script tag - use currentScript
      const url = new URL(scriptTag.src);
      config.widgetUrl = url.origin + '/widget';
    } else if (typeof import.meta !== 'undefined' && import.meta.url) {
      // ES module - use import.meta.url
      const url = new URL(import.meta.url);
      config.widgetUrl = url.origin + '/widget';
      console.log('AI Chat Widget: Using import.meta.url origin', config.widgetUrl);
    } else {
      // Last resort fallback
      config.widgetUrl = window.location.origin + '/widget';
      console.log('AI Chat Widget: Using window.location fallback origin', config.widgetUrl);
    }
  }
  
  // Also ensure we have the origin for postMessage
  let widgetOrigin = '';
  try {
    widgetOrigin = new URL(config.widgetUrl).origin;
  } catch {
    widgetOrigin = window.location.origin;
  }
  
  // Widget state
  let isOpen = config.startOpen;
  let iframe: HTMLIFrameElement | null = null;
  let container: HTMLDivElement | null = null;
  let button: HTMLDivElement | null = null;
  
  /**
   * Create floating chat button
   */
  function createButton() {
    // Use configuration (from env or user override)
    const photoName = config.buttonPhoto;
    const displayName = config.buttonName;
    const subtitle = config.buttonSubtitle;
    const cta = config.buttonCta;
    
    // Construct full image URL using the widget origin (it loads from the netlify project hosting the widget)
    let photoUrl = photoName;
    if (!photoName.startsWith('http://') && !photoName.startsWith('https://') && !photoName.startsWith('data:')) {
      // Try to get script tag more reliably
      let scriptTag = document.currentScript as HTMLScriptElement | null;
      
      // Fallback: Find script with exact match to widget.js (with trailing slash check)
      if (!scriptTag) {
        const scripts = document.querySelectorAll('script[src]');
        for (const script of scripts) {
          const src = (script as HTMLScriptElement).src;
          // Match only if ends with /widget.js or is exactly widget.js
          if (src.endsWith('/widget.js') || src.endsWith('/widget.js?') || src === 'widget.js') {
            scriptTag = script as HTMLScriptElement;
            break;
          }
        }
      }
      
      if (scriptTag && scriptTag.src) {
        const url = new URL(scriptTag.src);
        photoUrl = url.origin + '/' + photoName.replace(/^\//, '');
      }
    }

    // Card container
    button = document.createElement('div');
    button.id = 'ai-chat-widget-button';
    button.setAttribute('tabindex', '0');
    button.setAttribute('role', 'button');
    button.setAttribute('aria-label', 'Open chat');
    button.style.cssText = `
      position: fixed;
      ${config.position.includes('bottom') ? 'bottom: 32px;' : 'top: 32px;'}
      ${config.position.includes('right') ? 'right: 32px;' : 'left: 32px;'}
      width: 192px;
      background: #fff;
      border-radius: 16px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.12);
      z-index: ${config.zIndex};
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 16px 12px 12px 12px;
      cursor: pointer;
      transition: box-shadow 0.2s, transform 0.2s;
      border: none;
      outline: none;
      user-select: none;
    `;

    button.addEventListener('mouseenter', function() {
      // Only apply hover effect if widget is closed
      if (!isOpen) {
        button!.style.boxShadow = '0 8px 32px rgba(0,0,0,0.12)';
        button!.style.transform = 'translateY(-2px) scale(1.03)';
      }
    });
    button.addEventListener('mouseleave', function() {
      button!.style.transform = 'none';
      // Restore appropriate shadow based on state
      if (isOpen) {
        button!.style.boxShadow = '0 8px 32px rgba(0,0,0,0.12)';
      } else {
        button!.style.boxShadow = '0 8px 32px rgba(0,0,0,0.12)';
      }
    });
    button.addEventListener('click', toggleWidget);
    button.addEventListener('keydown', function(e: KeyboardEvent) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleWidget();
      }
    });

    // Profile image
    const img = document.createElement('img');
    img.src = photoUrl;
    img.alt = cta;
    img.style.cssText = `
      width: 58px;
      height: 58px;
      border-radius: 50%;
      object-fit: cover;
      border: 3px solid #fff;
      box-shadow: 0 8px 32px rgba(44,62,80,0.10);
      margin-bottom: 8px;
      background: #eee;
      display: block;
    `;
    
    // Error handling: Replace with fallback icon if image fails to load
    img.onerror = function() {
      console.warn('AI Chat Widget: Failed to load profile image from', photoUrl);
      // Create fallback: circular div with emoji or initials
      const fallback = document.createElement('div');
      fallback.style.cssText = `
        width: 58px;
        height: 58px;
        border-radius: 50%;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 24px;
        font-weight: bold;
        border: 3px solid #fff;
        box-shadow: 0 8px 32px rgba(44,62,80,0.10);
        margin-bottom: 8px;
      `;
      // Use first letter of display name or default emoji
      fallback.textContent = displayName ? cta.charAt(0).toUpperCase() : '💬';
      // Replace image with fallback
      img.parentNode!.replaceChild(fallback, img);
    };
    
    button.appendChild(img);

    // Subtitle
    const subtitleEl = document.createElement('div');
    subtitleEl.textContent = subtitle;
    subtitleEl.style.cssText = `
      font-size: 0.78rem;
      color: #555;
      margin-bottom: 12px;
      text-align: center;
      line-height: 1.3;
    `;
    button.appendChild(subtitleEl);

    // CTA button (visual element only - card handles all clicks)
    const ctaBtn = document.createElement('div');
    ctaBtn.textContent = cta;
    ctaBtn.style.cssText = `
      background: #7c4dff;
      color: #fff;
      font-size: 0.86rem;
      font-weight: 600;
      border-radius: 20px;
      padding: 8px 0;
      width: 100%;
      text-align: center;
      box-shadow: 0 8px 32px rgba(124,77,255,0.10);
      margin-top: 2px;
      transition: background 0.2s;
      user-select: none;
      pointer-events: none;
    `;
    button.appendChild(ctaBtn);

    document.body.appendChild(button);
  }
  
  /**
   * Create widget container and iframe
   */
  function createWidget() {
    container = document.createElement('div');
    container.id = 'ai-chat-widget-container';
    container.style.cssText = `
      position: fixed;
      ${config.position.includes('bottom') ? 'bottom: 32px;' : 'top: 32px;'}
      ${config.position.includes('right') ? 'right: 32px;' : 'left: 32px;'}
      width: ${config.width}px;
      height: ${config.height}px;
      max-width: calc(100vw - 40px);
      max-height: calc(100vh - 120px);
      border-radius: 12px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.12);
      z-index: ${config.zIndex};
      display: ${isOpen ? 'block' : 'none'};
      overflow: hidden;
      background: white;
    `;
    
    iframe = document.createElement('iframe');
    iframe.id = 'ai-chat-widget-iframe';
    iframe.src = config.widgetUrl;
    iframe.title = 'AI Chat Widget';
    
    // Log the URL being loaded for debugging
    console.log('AI Chat Widget: Loading iframe from', config.widgetUrl);
    
    iframe.style.cssText = `
      width: 100%;
      height: 100%;
      border: none;
      border-radius: 12px;
    `;
    
    // Security: Allow only necessary features
    // Note: Removed sandbox to avoid blocking issues in development
    // iframe.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms');
    iframe.setAttribute('allow', 'accelerometer; camera; microphone');
    
    // Add error handler
    iframe.onerror = function() {
      console.error('AI Chat Widget: Failed to load iframe from', config.widgetUrl);
    };
    
    iframe.onload = function() {
      console.log('AI Chat Widget: Iframe loaded successfully');
    };
    
    container.appendChild(iframe);
    document.body.appendChild(container);
    
    // Listen for messages from iframe
    window.addEventListener('message', handleMessage);
  }
  
  /**
   * Toggle widget visibility
   */
  function toggleWidget() {
    isOpen = !isOpen;
    
    if (container) {
      container.style.display = isOpen ? 'block' : 'none';
    }
    
    // Update button visual state to reflect widget state
    if (button) {
      button.setAttribute('aria-label', isOpen ? 'Close chat' : 'Open chat');
      
      // Visual state indicator: change opacity and shadow when active
      if (isOpen) {
        button.style.opacity = '0.7';
        button.style.boxShadow = '0 8px 32px rgba(0,0,0,0.12)';
      } else {
        button.style.opacity = '1';
        button.style.boxShadow = '0 8px 32px rgba(0,0,0,0.12)';
      }
    }
    
    // Notify iframe of state change
    if (iframe && iframe.contentWindow) {
      iframe.contentWindow.postMessage({
        type: 'widget-state-change',
        isOpen: isOpen
      }, widgetOrigin);
    }
  }
  
  /**
   * Handle messages from iframe
   */
  function handleMessage(event: MessageEvent) {
    // Security: Verify origin
    const widgetOrigin = new URL(config.widgetUrl).origin;
    if (event.origin !== widgetOrigin) {
      return;
    }
    
    const data = event.data;
    if (!data || typeof data !== 'object') {
      return;
    }
    
    const type = data.type;
    
    switch (type) {
      case 'widget-minimize':
        if (isOpen) {
          toggleWidget();
        }
        break;
        
      case 'widget-resize':
        if (container && data.height) {
          container.style.height = data.height + 'px';
        }
        break;
        
      case 'widget-ready':
        console.log('AI Chat Widget loaded successfully');
        break;
    }
  }
  
  /**
   * Update button appearance based on screen size
   */
  function updateButtonAppearance(isMobile: boolean) {
    if (!button) return;
    
    // Get child elements
    const img = button.querySelector('img, div[style*="border-radius: 50%"]') as HTMLElement;
    const subtitle = button.children[1] as HTMLElement;
    const ctaBtn = button.children[2] as HTMLElement;
    
    if (isMobile) {
      // Reduced version: transparent background, only image and CTA
      button.style.cssText = `
        position: fixed;
        ${config.position.includes('bottom') ? 'bottom: 32px;' : 'top: 32px;'}
        ${config.position.includes('right') ? 'right: 32px;' : 'left: 32px;'}
        width: 80px;
        background: transparent;
        border-radius: 16px;
        box-shadow: none;
        z-index: ${config.zIndex};
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 0;
        cursor: pointer;
        transition: transform 0.2s;
        border: none;
        outline: none;
        user-select: none;
      `;
      
      // Hide subtitle on mobile
      if (subtitle) {
        subtitle.style.display = 'none';
      }
      
      // Adjust image size for mobile
      if (img) {
        img.style.width = '58px';
        img.style.height = '58px';
        img.style.marginBottom = '8px';
      }
      
      // Adjust CTA button for mobile
      if (ctaBtn) {
        ctaBtn.style.fontSize = '0.75rem';
        ctaBtn.style.padding = '6px 12px';
        ctaBtn.style.width = 'auto';
        ctaBtn.style.whiteSpace = 'nowrap';
      }
    } else {
      // Full version: white background with shadow, image, subtitle, and CTA
      button.style.cssText = `
        position: fixed;
        ${config.position.includes('bottom') ? 'bottom: 32px;' : 'top: 32px;'}
        ${config.position.includes('right') ? 'right: 32px;' : 'left: 32px;'}
        width: 192px;
        background: #fff;
        border-radius: 16px;
        box-shadow: 0 8px 32px rgba(0,0,0,0.12);
        z-index: ${config.zIndex};
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 16px 12px 12px 12px;
        cursor: pointer;
        transition: box-shadow 0.2s, transform 0.2s;
        border: none;
        outline: none;
        user-select: none;
        opacity: ${isOpen ? '0.7' : '1'};
      `;
      
      // Show subtitle on desktop
      if (subtitle) {
        subtitle.style.display = 'block';
        subtitle.style.fontSize = '0.78rem';
        subtitle.style.color = '#555';
        subtitle.style.marginBottom = '12px';
        subtitle.style.textAlign = 'center';
        subtitle.style.lineHeight = '1.3';
      }
      
      // Reset image size for desktop
      if (img) {
        img.style.width = '58px';
        img.style.height = '58px';
        img.style.marginBottom = '8px';
      }
      
      // Reset CTA button for desktop
      if (ctaBtn) {
        ctaBtn.style.fontSize = '0.86rem';
        ctaBtn.style.padding = '8px 0';
        ctaBtn.style.width = '100%';
        ctaBtn.style.whiteSpace = 'normal';
      }
    }
  }
  
  /**
   * Responsive handling
   */
  function handleResize() {
    const isMobile = window.innerWidth < 768;
    
    // Update button appearance based on screen size
    updateButtonAppearance(isMobile);
    
    // Handle container responsive behavior
    if (!container) return;
    
    if (isMobile) {
      container.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        width: 100%;
        height: 100%;
        max-width: 100%;
        max-height: 100%;
        border-radius: 0;
        z-index: ${config.zIndex};
        display: ${isOpen ? 'block' : 'none'};
        background: white;
      `;
    } else {
      container.style.cssText = `
        position: fixed;
        ${config.position.includes('bottom') ? 'bottom: 32px;' : 'top: 32px;'}
        ${config.position.includes('right') ? 'right: 32px;' : 'left: 32px;'}
        width: ${config.width}px;
        height: ${config.height}px;
        max-width: calc(100vw - 40px);
        max-height: calc(100vh - 120px);
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(0,0,0,0.12);
        z-index: ${config.zIndex};
        display: ${isOpen ? 'block' : 'none'};
        background: white;
      `;
    }
  }
  
  /**
   * Initialize widget on DOM ready
   */
  function init() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
      return;
    }
    
    createButton();
    createWidget();
    window.addEventListener('resize', handleResize);
    handleResize();
  }
  
  // Auto-initialize
  init();
  
  // Public API
  interface AIChatWidgetAPI {
    open: () => void;
    close: () => void;
    toggle: () => void;
    isOpen: () => boolean;
  }
  
  interface WindowWithAIChatWidget extends Window {  
    AIChatWidget?: AIChatWidgetAPI;  
  }  

  (window as WindowWithAIChatWidget).AIChatWidget = { 
    open: function() { 
      if (!isOpen) toggleWidget(); 
    },
    close: function() { 
      if (isOpen) toggleWidget(); 
    },
    toggle: toggleWidget,
    isOpen: function() { 
      return isOpen; 
    },
  };
  
})();
