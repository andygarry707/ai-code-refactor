# AI Code Refactor Tool

A powerful command-line tool that leverages OpenAI's GPT models to automatically refactor and optimize your code. Perfect for improving code quality, readability, and performance across multiple programming languages.

## 🚀 Features

- **AI-Powered Refactoring**: Uses OpenAI GPT models to intelligently improve your code
- **Multi-Language Support**: Works with JavaScript, TypeScript, Python, Java, C++, and more
- **Smart Optimization**: Focuses on performance, readability, and best practices
- **Automatic Documentation**: Adds explanatory comments and documentation
- **CLI Interface**: Simple command-line interface for easy integration into workflows
- **Configurable**: Customizable AI models, temperature settings, and output options

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/ai-code-refactor.git
cd ai-code-refactor

# Install dependencies
npm install

# Make globally available (optional)
npm link
```

## ⚙️ Setup

1. **Get an OpenAI API Key**: Sign up at [OpenAI](https://platform.openai.com/) and get your API key

2. **Configure the tool**:
   ```bash
   # Set your API key
   ai-refactor config --set-key your-openai-api-key
   
   # Or set as environment variable
   export OPENAI_API_KEY=your-openai-api-key
   ```

## 🔧 Usage

### Basic Refactoring

```bash
# Refactor a single file
ai-refactor refactor path/to/your/file.js

# Specify custom output location
ai-refactor refactor input.js -o refactored-output.js

# Use different AI model
ai-refactor refactor file.py --model gpt-3.5-turbo

# Dry run (see changes without writing files)
ai-refactor refactor file.js --dry-run
```

### Configuration

```bash
# Show current configuration
ai-refactor config --show

# Set OpenAI API key
ai-refactor config --set-key your-api-key
```

### Command Options

- `-o, --output <file>`: Specify output file path
- `-m, --model <model>`: Choose AI model (default: gpt-4)
- `-t, --temperature <temp>`: Set creativity level (0-1, default: 0.1)
- `--dry-run`: Preview changes without writing files

## 📖 Examples

### JavaScript Example

**Before** (`examples/messy-code.js`):
```javascript
function calculateTotal(items) {
var total = 0;
for(var i=0;i<items.length;i++){
if(items[i].price){
total+=items[i].price*items[i].quantity;
}
}
return total;
}
```

**After refactoring**:
```javascript
/**
 * Calculates the total cost of items in a shopping cart
 * @param {Array} items - Array of item objects with price and quantity properties
 * @returns {number} Total cost of all items
 */
function calculateTotal(items) {
  if (!Array.isArray(items)) {
    throw new Error('Items must be an array');
  }
  
  return items.reduce((total, item) => {
    // Only include items with valid price and quantity
    if (item && typeof item.price === 'number' && typeof item.quantity === 'number') {
      return total + (item.price * item.quantity);
    }
    return total;
  }, 0);
}
```

### Try It Yourself

```bash
# Refactor the example files
ai-refactor refactor examples/messy-code.js
ai-refactor refactor examples/legacy-python.py
```

## 🛠️ Technical Details

### Supported Languages

- JavaScript (.js)
- TypeScript (.ts, .tsx)
- Python (.py)
- Java (.java)
- C/C++ (.c, .cpp)
- C# (.cs)
- PHP (.php)
- Ruby (.rb)
- Go (.go)
- Rust (.rs)
- Swift (.swift)
- Kotlin (.kt)

### AI Improvements Focus

1. **Code Quality**: Better structure, readability, and maintainability
2. **Performance**: Optimized algorithms and efficient patterns
3. **Best Practices**: Modern language conventions and standards
4. **Documentation**: Clear comments and explanations
5. **Error Handling**: Robust error management
6. **Security**: Address potential vulnerabilities

## 🔒 Privacy & Security

- Your code is sent to OpenAI's API for processing
- No code is stored permanently by this tool
- Ensure you comply with your organization's data policies
- Consider using environment variables for API keys

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙋‍♂️ Support

- Create an issue for bugs or feature requests
- Check existing issues before creating new ones
- Provide code examples when reporting issues

## 🌟 Showcase

This project demonstrates:
- **OpenAI API Integration**: Real-world AI service integration
- **CLI Development**: Professional command-line tool development
- **Node.js Best Practices**: Modern JavaScript/Node.js patterns
- **Developer Workflow Tools**: Tools that enhance productivity
- **Configuration Management**: Flexible settings and environment handling

Perfect for showcasing modern developer tool creation and AI integration skills in a freelance portfolio!