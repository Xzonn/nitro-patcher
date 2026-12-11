export { Buffer } from "buffer";
export const window = globalThis;

const navigatorAppName = globalThis.navigator?.appName;
export { navigatorAppName as "navigator.appName" };
