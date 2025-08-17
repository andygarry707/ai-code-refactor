#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { refactorFile } from './refactor.js';
import { loadConfig } from './config.js';

const program = new Command();

program
  .name('ai-refactor')
  .description('AI-powered code refactoring tool using OpenAI')
  .version('1.0.0');

program
  .command('refactor')
  .description('Refactor a code file using AI')
  .argument('<file>', 'Path to the code file to refactor')
  .option('-o, --output <file>', 'Output file path (default: adds .refactored extension)')
  .option('-m, --model <model>', 'OpenAI model to use (default: gpt-4)')
  .option('-t, --temperature <temp>', 'Temperature for AI generation (0-1)', parseFloat)
  .option('--dry-run', 'Show what would be refactored without writing files')
  .action(async (file, options) => {
    try {
      const config = await loadConfig();
      
      if (!config.openaiApiKey) {
        console.error(chalk.red('Error: OpenAI API key not found. Please set OPENAI_API_KEY environment variable or configure it.'));
        process.exit(1);
      }

      const spinner = ora('Refactoring code with AI...').start();
      
      const result = await refactorFile(file, {
        ...config,
        ...options
      });

      spinner.succeed('Code refactoring completed!');
      
      console.log(chalk.green(`\n✅ Refactored: ${file}`));
      console.log(chalk.blue(`📄 Output: ${result.outputPath}`));
      
      if (result.changes && result.changes.length > 0) {
        console.log(chalk.yellow('\n🔧 Changes made:'));
        result.changes.forEach(change => {
          console.log(chalk.dim(`  • ${change}`));
        });
      }
      
    } catch (error) {
      console.error(chalk.red(`Error: ${error.message}`));
      process.exit(1);
    }
  });

program
  .command('config')
  .description('Configure AI refactor settings')
  .option('--set-key <key>', 'Set OpenAI API key')
  .option('--show', 'Show current configuration')
  .action(async (options) => {
    const { setConfig, showConfig } = await import('./config.js');
    
    if (options.setKey) {
      await setConfig({ openaiApiKey: options.setKey });
      console.log(chalk.green('✅ OpenAI API key configured successfully'));
    }
    
    if (options.show) {
      const config = await loadConfig();
      console.log(chalk.blue('Current configuration:'));
      console.log(chalk.dim(`  Model: ${config.model}`));
      console.log(chalk.dim(`  Temperature: ${config.temperature}`));
      console.log(chalk.dim(`  API Key: ${config.openaiApiKey ? '***configured***' : 'not set'}`));
    }
  });

program.parse();