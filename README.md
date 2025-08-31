# AI Agent - Intelligent Code Assistant

An intelligent AI-powered code assistant that can execute commands, generate code, and help with development tasks using the Groq API and Llama 4 Maverick model.

## 🚀 Features

- **AI-Powered Code Generation**: Uses Groq API with Llama 4 Maverick 17B model for intelligent code generation
- **Command Execution**: Execute Linux/bash commands directly from the agent
- **Multi-Modal Thinking**: Implements START → THINK → ACTION → OBSERVE → OUTPUT workflow
- **JSON-Based Communication**: Structured communication format for reliable interactions
- **Tool Integration**: Extensible tool system for various functionalities

## 📁 Project Structure

```
Agent/
├── index.js              # Main AI agent application
├── package.json          # Node.js dependencies and scripts
├── calculator/           # Calculator web application
│   ├── index.html       # Calculator interface
│   ├── script.js        # Calculator functionality
│   └── style.css        # Calculator styling
├── toso/                # Todo list application
│   ├── index.html       # Todo interface
│   ├── script.js        # Todo functionality
│   └── style.css        # Todo styling
└── README.md            # This file
```

## 🛠️ Built Projects

### 1. Calculator (`/calculator`)
A fully functional web-based calculator with:
- Basic arithmetic operations (+, -, *, /)
- Percentage calculations
- Clear and delete functionality
- Responsive design

**Features:**
- Real-time calculation display
- Keyboard support
- Error handling
- Clean, modern UI

### 2. Todo List (`/toso`)
A simple and efficient todo list application with:
- Add new todos
- Mark todos as complete
- Delete todos
- Persistent storage

**Features:**
- Clean, minimal interface
- Local storage persistence
- Responsive design
- Easy task management

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- Git Bash (for Windows users)
- Groq API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd Agent
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Get your Groq API key from [Groq Console](https://console.groq.com/)
   - Add your API key to the `index.js` file (replace `GROQ_API_KEY`)

4. **Run the development server**
   ```bash
   npm run dev
   ```

## 🔧 Usage

### Running the AI Agent

The main application (`index.js`) runs an AI agent that can:
- Execute system commands
- Generate code based on user queries
- Provide weather information (demo function)
- Follow a structured thinking process

### Example Usage

```javascript
// The agent follows this workflow:
// START → THINK → ACTION → OBSERVE → OUTPUT

// Example query: "create a calendar project using HTML CSS JS with full functionality"
```

### Available Tools

1. **executeCommand(command)**: Executes Linux/bash commands
   - Returns STDOUT and STDERR
   - Cross-platform support (Windows/Linux)

2. **getWeatherInfo(cityname)**: Demo weather function
   - Returns mock weather data for any city

## 🏗️ Architecture

### AI Agent Workflow

The agent implements a sophisticated thinking process:

1. **START**: User provides a query
2. **THINK**: Agent analyzes the query (3-4 iterations)
3. **ACTION**: Agent calls appropriate tools with parameters
4. **OBSERVE**: Agent receives tool output
5. **OUTPUT**: Agent provides final response

### JSON Communication Format

```json
{
  "step": "think|action|observe|output",
  "tool": "toolName",
  "input": "toolInput",
  "content": "messageContent"
}
```

## 📦 Dependencies

- **@google/generative-ai**: Google's Generative AI SDK
- **groq-sdk**: Groq API client for fast LLM inference
- **openai**: OpenAI API client

## 🔧 Development

### Scripts

- `npm run dev`: Start development server with file watching
- `node index.js`: Run the agent directly

### Adding New Tools

To add new tools to the agent:

1. Create your tool function
2. Add it to the `TOOLS_MAP` object
3. Update the system prompt to include the new tool

```javascript
const TOOLS_MAP = {
  executeCommand: executeCommand,
  getWeatherInfo: getWeatherInfo,
  yourNewTool: yourNewToolFunction
}
```

## 🌟 Features in Detail

### Cross-Platform Command Execution

The agent automatically detects the operating system and uses the appropriate shell:
- **Windows**: Uses Git Bash (`C:\Program Files\Git\bin\bash.exe`)
- **Linux/Mac**: Uses native bash

### Error Handling

- Graceful error handling for command execution
- JSON parsing error recovery
- Tool availability validation

### Extensible Architecture

- Modular tool system
- Easy to add new AI models
- Configurable system prompts

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 🆘 Support

For issues and questions:
1. Check the existing issues
2. Create a new issue with detailed description
3. Include error messages and system information

---

**Built with ❤️ using Node.js, Groq API, and Llama 4 Maverick**
