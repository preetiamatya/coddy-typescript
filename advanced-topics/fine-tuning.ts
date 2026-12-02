// Create the AppConfig interface

interface AppConfig {
  [key: string]: string | number | boolean;
}

// Create the validateConfigValue function
function validateConfigValue(config: AppConfig, key: string): string {
  if (!Object.prototype.hasOwnProperty.call(config, key)) {
    return "missing";
  }

  const value = config[key];

  if (typeof value === "string") {
    return "string";
  }
  if (typeof value === "number") {
    return "number";
  }
  if (typeof value === "boolean") {
    return "boolean";
  }

  return "missing";
}


// Create the getConfigAsString function
function getConfigAsString(config: AppConfig, key: string): string {
  if (!Object.prototype.hasOwnProperty.call(config, key)) {
    return "undefined";
  }

  return config[key] as string;
}


// Create the processConfig function
function processConfig(
  config: AppConfig,
  key: string
): string | number | boolean | null {
  const valueType = validateConfigValue(config, key);

  if (valueType === "missing") {
    return null;
  }

  const value = config[key];

  if (valueType === "string") {
    return (value as string).toUpperCase();
  }
  if (valueType === "number") {
    return (value as number) * 10;
  }
  if (valueType === "boolean") {
    return !(value as boolean);
  }

  return null;
}
const settings: AppConfig = {
  appName: "MyApp",
  version: 2.1,
  debugMode: true,
  maxUsers: 100,
  theme: "dark",
};
console.log(validateConfigValue(settings, "appName"));    // "string"
console.log(validateConfigValue(settings, "version"));    // "number"
console.log(validateConfigValue(settings, "debugMode"));  // "boolean"
console.log(validateConfigValue(settings, "timeout"));    // "missing"

console.log(getConfigAsString(settings, "theme"));        // "dark"
console.log(getConfigAsString(settings, "missing"));      // "undefined"

console.log(processConfig(settings, "appName"));          // "MYAPP"
console.log(processConfig(settings, "maxUsers"));         // 1000
console.log(processConfig(settings, "debugMode"));       // false
console.log(processConfig(settings, "invalid"));          // null





