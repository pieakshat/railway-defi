import { setLoggers } from "@railgun-community/wallet";

const formatTimestamp = () => {
    return new Date().toISOString();
};

/**
 * Forwards RAILGUN engine logs to the browser console with timestamps.
 */
export const setEngineLoggers = () => {
    const logMessage = (message: unknown) => {
        console.log(`Engine log: ${formatTimestamp()}`, message);
    };

    const logError = (error: unknown) => {
        console.error(`Engine error: ${formatTimestamp()}`, error);
    };

    setLoggers(logMessage, logError);
};

