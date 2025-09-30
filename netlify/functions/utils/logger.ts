// Conditional logging utility for production environments
// Logs are only output when DEBUG_MODE environment variable is set to "true"

const isDebugMode = process.env.DEBUG_MODE === 'true';

export const logger = {
  log: (...args: unknown[]): void => {
    if (isDebugMode) {
      console.log(...args);
    }
  },
  
  warn: (...args: unknown[]): void => {
    // Warnings are always logged as they indicate potential issues
    console.warn(...args);
  },
  
  error: (...args: unknown[]): void => {
    // Errors are always logged for debugging critical issues
    console.error(...args);
  },
  
  info: (...args: unknown[]): void => {
    if (isDebugMode) {
      console.info(...args);
    }
  },
  
  debug: (...args: unknown[]): void => {
    if (isDebugMode) {
      console.debug(...args);
    }
  }
};
