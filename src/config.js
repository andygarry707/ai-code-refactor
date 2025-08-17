import fs from 'fs-extra';
import path from 'path';
import os from 'os';

const CONFIG_DIR = path.join(os.homedir(), '.ai-refactor');
const CONFIG_FILE = path.join(CONFIG_DIR, 'config.json');

const DEFAULT_CONFIG = {
  model: 'gpt-4',
  temperature: 0.1,
  openaiApiKey: process.env.OPENAI_API_KEY || null
};

export async function loadConfig() {
  try {
    await fs.ensureDir(CONFIG_DIR);
    
    if (await fs.pathExists(CONFIG_FILE)) {
      const savedConfig = await fs.readJson(CONFIG_FILE);
      return { ...DEFAULT_CONFIG, ...savedConfig };
    }
    
    return { ...DEFAULT_CONFIG };
  } catch (error) {
    console.warn('Warning: Could not load configuration, using defaults');
    return { ...DEFAULT_CONFIG };
  }
}

export async function setConfig(newConfig) {
  try {
    await fs.ensureDir(CONFIG_DIR);
    
    const currentConfig = await loadConfig();
    const updatedConfig = { ...currentConfig, ...newConfig };
    
    await fs.writeJson(CONFIG_FILE, updatedConfig, { spaces: 2 });
    return updatedConfig;
  } catch (error) {
    throw new Error(`Failed to save configuration: ${error.message}`);
  }
}

export async function showConfig() {
  const config = await loadConfig();
  return {
    ...config,
    openaiApiKey: config.openaiApiKey ? '***configured***' : 'not set'
  };
}