# Prompt AI Integration

A modern, elegant React TypeScript application for managing AI prompts and integrating with multiple AI models (OpenAI, Gemini, Anthropic, etc.). This project serves as an interface between your applications and various AI providers, with comprehensive token tracking and cost management.

## Features

### 🔐 Authentication
- User registration
- Login with email/password
- Forgot password functionality
- Session management with localStorage

### 📝 Prompt Management
- Create, edit, and delete prompts
- Support for dynamic variables in prompts (e.g., `{{name}}`, `{{topic}}`)
- Variable management with default values
- Organized prompt library

### 🤖 AI Model Integration
- Support for multiple AI providers:
  - OpenAI (GPT-4, GPT-3.5 Turbo)
  - Google Gemini
  - Anthropic Claude
  - Custom endpoints
- Configurable API keys and endpoints
- Model-specific token limits and pricing

### 💰 Token Cost Tracking
- Real-time token counting for inputs and outputs
- Cost calculation based on model pricing
- Detailed cost breakdown per execution
- Historical cost analysis

### 📊 Usage History
- Complete history of prompt executions
- Token usage analytics (input/output breakdown)
- Filter by AI model
- Visual progress bars and statistics
- Export-ready data format

### 🎨 Elegant UI
- Modern, responsive design with Tailwind CSS
- Beautiful gradient backgrounds
- Intuitive navigation
- Clean, professional interface
- Dark mode compatible color schemes

## Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React Context API
- **Data Persistence**: LocalStorage (can be easily replaced with API calls)

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd prompt_admin_main
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   └── layout/         # Layout components (DashboardLayout)
├── context/            # React Context providers
│   ├── AuthContext.tsx # Authentication state management
│   └── AppContext.tsx  # Application state (prompts, models, history)
├── pages/              # Page components
│   ├── auth/          # Authentication pages
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   └── ForgotPassword.tsx
│   └── dashboard/     # Dashboard pages
│       ├── Dashboard.tsx
│       ├── Prompts.tsx
│       ├── Models.tsx
│       └── History.tsx
├── types/             # TypeScript type definitions
│   └── index.ts
├── App.tsx            # Main application component with routing
└── main.tsx           # Application entry point
```

## Usage Guide

### 1. Authentication

Start by registering a new account or logging in with existing credentials.

### 2. Configure AI Models

Navigate to the **AI Models** section to:
- View pre-configured models (GPT-4, GPT-3.5, Gemini Pro)
- Add custom models with your API keys
- Configure pricing per 1K tokens

### 3. Create Prompts

In the **Prompts** section:
- Click "New Prompt" to create a prompt
- Write your prompt content
- Add variables using `{{variableName}}` syntax
- Define default values for variables

### 4. Execute Prompts

- Select a prompt and click "Execute"
- Choose an AI model
- Fill in variable values
- View the AI-generated response
- Track tokens and costs automatically

### 5. Monitor Usage

In the **History** section:
- View all past executions
- Filter by AI model
- Analyze token usage patterns
- Track total costs

## API Integration

Currently, the application uses mock data for AI responses. To integrate with real AI APIs:

1. Update `src/context/AppContext.tsx` in the `executePrompt` function
2. Replace the mock API call with actual API requests to your AI provider
3. Example structure for OpenAI:

```typescript
const executePrompt = async (promptId: string, modelId: string, variables: Record<string, string>) => {
  const prompt = prompts.find(p => p.id === promptId);
  const model = models.find(m => m.id === modelId);

  // Process prompt with variables
  let processedContent = prompt.content;
  Object.entries(variables).forEach(([key, value]) => {
    processedContent = processedContent.replace(new RegExp(`{{${key}}}`, 'g'), value);
  });

  // Call OpenAI API
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${model.apiKey}`
    },
    body: JSON.stringify({
      model: model.name,
      messages: [{ role: 'user', content: processedContent }]
    })
  });

  const data = await response.json();
  // Process response and calculate costs
};
```

## Security Considerations

⚠️ **Important**: This application stores API keys in localStorage for demonstration purposes. For production use:

1. Never store API keys in client-side code
2. Implement a backend API to handle AI model requests
3. Use environment variables for sensitive data
4. Implement proper authentication with JWT tokens
5. Add API rate limiting and usage quotas

## Future Enhancements

- [ ] Backend API integration
- [ ] Database for persistent storage
- [ ] Real-time collaboration
- [ ] Prompt templates library
- [ ] Export history to CSV/JSON
- [ ] Advanced analytics and visualizations
- [ ] Prompt versioning
- [ ] Team collaboration features
- [ ] API key encryption
- [ ] Webhook support

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Support

For issues and questions, please open an issue on the GitHub repository.
