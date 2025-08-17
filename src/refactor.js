import OpenAI from 'openai';
import fs from 'fs-extra';
import path from 'path';

export async function refactorFile(filePath, options = {}) {
  const {
    openaiApiKey,
    model = 'gpt-4',
    temperature = 0.1,
    output,
    dryRun = false
  } = options;

  if (!await fs.pathExists(filePath)) {
    throw new Error(`File not found: ${filePath}`);
  }

  const fileContent = await fs.readFile(filePath, 'utf8');
  const fileExtension = path.extname(filePath);
  const language = getLanguageFromExtension(fileExtension);

  const openai = new OpenAI({
    apiKey: openaiApiKey
  });

  const prompt = createRefactorPrompt(fileContent, language);

  const completion = await openai.chat.completions.create({
    model,
    temperature,
    messages: [
      {
        role: 'system',
        content: 'You are an expert code refactoring assistant. Your job is to improve code quality, readability, and performance while maintaining functionality. Always provide clean, well-documented code with explanatory comments.'
      },
      {
        role: 'user',
        content: prompt
      }
    ]
  });

  const refactoredCode = extractCodeFromResponse(completion.choices[0].message.content);
  const changes = extractChangesFromResponse(completion.choices[0].message.content);

  const outputPath = output || generateOutputPath(filePath);

  if (!dryRun) {
    await fs.writeFile(outputPath, refactoredCode, 'utf8');
  }

  return {
    originalPath: filePath,
    outputPath,
    refactoredCode,
    changes,
    dryRun
  };
}

function createRefactorPrompt(code, language) {
  return `Please refactor and optimize the following ${language} code. Focus on:

1. **Code Quality**: Improve readability, structure, and maintainability
2. **Performance**: Optimize for better performance where possible
3. **Best Practices**: Follow modern ${language} best practices and conventions
4. **Documentation**: Add clear, helpful comments explaining complex logic
5. **Error Handling**: Improve error handling where needed
6. **Security**: Address any potential security issues

Please provide:
- The refactored code
- A brief list of changes made

Original code:
\`\`\`${language}
${code}
\`\`\`

Please respond with the refactored code wrapped in \`\`\`${language} code blocks, followed by a "Changes made:" section listing the improvements.`;
}

function extractCodeFromResponse(response) {
  const codeBlockRegex = /```[\w]*\n([\s\S]*?)```/;
  const match = response.match(codeBlockRegex);
  return match ? match[1].trim() : response;
}

function extractChangesFromResponse(response) {
  const changesSection = response.split('Changes made:')[1];
  if (!changesSection) return [];
  
  return changesSection
    .split('\n')
    .filter(line => line.trim().startsWith('-') || line.trim().startsWith('•') || line.trim().startsWith('*'))
    .map(line => line.replace(/^[\s\-\•\*]+/, '').trim())
    .filter(line => line.length > 0);
}

function getLanguageFromExtension(ext) {
  const languageMap = {
    '.js': 'javascript',
    '.ts': 'typescript',
    '.jsx': 'jsx',
    '.tsx': 'tsx',
    '.py': 'python',
    '.java': 'java',
    '.cpp': 'cpp',
    '.c': 'c',
    '.cs': 'csharp',
    '.php': 'php',
    '.rb': 'ruby',
    '.go': 'go',
    '.rs': 'rust',
    '.swift': 'swift',
    '.kt': 'kotlin'
  };
  
  return languageMap[ext] || 'code';
}

function generateOutputPath(originalPath) {
  const parsed = path.parse(originalPath);
  return path.join(parsed.dir, `${parsed.name}.refactored${parsed.ext}`);
}