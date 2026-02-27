


NitroChat - Feature Specification
Product Overview
NitroChat is a production-ready, white-label AI chatbot client that connects to MCP (Model Context Protocol) servers via HTTP/SSE. As part of the NitroStack ecosystem, it's designed for customer-facing deployments with full branding customization, enterprise security, and seamless integration with NitroCloud's managed hosting platform.
Core Value Proposition
NitroChat solves the "last mile" problem for MCP servers - providing a beautiful, production-ready chat interface that end-users can interact with, without requiring developers to build their own frontend.

Challenge
NitroChat Solution
Building chat UI from scratch
Pre-built, customizable Next.js application
MCP protocol complexity
Standard SSE/HTTP client with automatic tool execution
White-labeling
Comprehensive branding and theming system
Deployment complexity
One-click deployment via NitroCloud
Multi-provider AI
Support for OpenAI and Gemini with seamless switching
Mobile support
Mobile-first, responsive design



System Architecture
┌─────────────────────────────────────────────────────────────────────────────┐
│                          NitroChat Architecture                              │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌─────────────────────────────────────────────────────────────────────────┐│
│  │                         End User Browser                                 ││
│  │                                                                         ││
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                  ││
│  │  │ Chat Input   │  │ Message List │  │ Settings     │                  ││
│  │  │ Component    │  │ Component    │  │ Panel        │                  ││
│  │  └──────┬───────┘  └──────┬───────┘  └──────────────┘                  ││
│  │         │                 │                                             ││
│  │         ▼                 ▼                                             ││
│  │  ┌────────────────────────────────────────────────────────────────────┐││
│  │  │                    Zustand Store (State Management)                 │││
│  │  │  • Messages array    • Provider selection    • MCP data            │││
│  │  └────────────────────────────────────────────────────────────────────┘││
│  └─────────────────────────────────────────────────────────────────────────┘│
│                                        │                                     │
│                 ┌──────────────────────┴──────────────────────┐             │
│                 ▼                                              ▼             │
│  ┌────────────────────────────────┐     ┌────────────────────────────────┐  │
│  │     /api/chat (Next.js API)   │     │   MCP Client (SSE Transport)   │  │
│  │                                │     │                                │  │
│  │  • OpenAI SDK integration      │     │  • Connect via SSE             │  │
│  │  • Gemini SDK integration      │     │  • List tools/prompts/resources│  │
│  │  • Tool call orchestration     │     │  • Execute tools               │  │
│  │  • Rate limiting               │     │  • Ping/health check           │  │
│  └───────────────┬────────────────┘     └───────────────┬────────────────┘  │
│                  │                                       │                   │
│                  ▼                                       ▼                   │
│  ┌────────────────────────────────┐     ┌────────────────────────────────┐  │
│  │      AI Provider APIs          │     │       MCP Server (HTTP)        │  │
│  │                                │     │                                │  │
│  │  • OpenAI (gpt-4, etc.)       │     │  • NitroStack Server           │  │
│  │  • Google Gemini              │     │  • Tools, Resources, Prompts    │  │
│  │  • (Future: Anthropic, etc.)  │     │  • Widget rendering             │  │
│  └────────────────────────────────┘     └────────────────────────────────┘  │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘


Core Features
1. Chat Interface
1.1 Message Handling
// State management with Zustand
interface ChatStore {
  messages: ChatMessage[];
  isLoading: boolean;
  provider: 'openai' | 'gemini';
  tools: McpTool[];
  prompts: McpPrompt[];
  resources: McpResource[];
  
  addMessage: (message: ChatMessage) => void;
  updateMessage: (id: string, update: Partial<ChatMessage>) => void;
  clearMessages: () => void;
  exportChat: () => string;
  importChat: (data: string) => void;
}

Message Types:

user - User input messages
assistant - AI responses
tool - Tool execution results

Features:

Auto-scroll to latest message
Message timestamps
Copy message content
Tool call visualization
Loading indicators
1.2 Input Component
Feature
Description
Auto-resize textarea
Expands up to 200px based on content
Keyboard shortcuts
Enter to send, Shift+Enter for new line
Character limit
Configurable max length with counter
Image upload button
Optional, configurable
Voice input button
Optional, future feature
Submit button
Disabled when empty or loading

1.3 Welcome Screen
When no messages exist, displays:

Brand logo and tagline
Suggested prompts (configurable)
MCP prompts from server
Quick action buttons


2. MCP Integration
2.1 MCP Client
Full MCP protocol support via official SDK:

class McpClient {
  // Connection
  async connect(config: McpClientConfig): Promise<void>;
  async disconnect(): Promise<void>;
  isClientConnected(): boolean;
  
  // Health
  async ping(): Promise<boolean>;
  
  // Tools
  async listTools(): Promise<McpResponse>;
  async callTool(name: string, args: Record<string, any>): Promise<McpResponse>;
  
  // Prompts
  async listPrompts(): Promise<McpResponse>;
  async getPrompt(name: string, args?: Record<string, any>): Promise<McpResponse>;
  
  // Resources
  async listResources(): Promise<McpResponse>;
  async readResource(uri: string): Promise<McpResponse>;
}

Connection Features:

SSE (Server-Sent Events) transport
Automatic reconnection with retry logic
URL endpoint rewriting for compatibility
Bearer token authentication support
Connection timeout handling
2.2 Tool Execution Flow
User Message → AI Analysis → Tool Selection → MCP Tool Call → Result → AI Response
      ↑                                                              │
      └──────────────── Continue conversation if needed ─────────────┘

Tool Call Display:

Tool name and arguments shown
Execution status indicator
Result content rendered
Error handling with user feedback


3. AI Provider Integration
3.1 Multi-Provider Support
Provider
Model
Features
OpenAI
gpt-4, gpt-4-turbo, gpt-3.5-turbo
Function calling, streaming
Gemini
gemini-pro, gemini-1.5
Tool use, multimodal

3.2 Provider Configuration
ai: {
  defaultProvider: 'openai' | 'gemini';
  enableProviderSwitch: boolean;  // Allow users to switch
  openai: {
    enabled: boolean;  // Set by OPENAI_API_KEY env var
  };
  gemini: {
    enabled: boolean;  // Set by GEMINI_API_KEY env var
  };
}

Important: API keys are server-side only. Users never see or input keys.


4. Branding & Theming
4.1 Branding Configuration
branding: {
  name: string;        // "Acme AI Assistant"
  tagline: string;     // "Your intelligent helper"
  logo?: string;       // URL to logo image
  favicon?: string;    // URL to favicon
}
4.2 Theme System
11 customizable colors:

Color
Purpose
Default
primary
Main accent color
#3b82f6 (Blue)
secondary
Secondary accent
#8b5cf6 (Purple)
accent
Highlights
#f59e0b (Amber)
background
Page background
#0f172a (Dark slate)
foreground
Text color
#f8fafc (Light slate)
muted
Disabled/secondary text
#64748b (Slate)
border
Border color
#334155 (Dark border)
card
Card backgrounds
#1e293b (Card bg)
error
Error states
#ef4444 (Red)
success
Success states
#10b981 (Green)
warning
Warning states
#f59e0b (Amber)


Theme Modes:

dark - Default dark theme
light - Light theme
auto - System preference
4.3 UI Preferences
ui: {
  layout: 'centered' | 'fullwidth';
  maxWidth: string;         // "1200px"
  borderRadius: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  fontSize: 'sm' | 'base' | 'lg';
  animationsEnabled: boolean;
}
4.4 Custom CSS
Inject custom styles:

customCss: `
  .chat-message {
    /* Custom message styling */
  }
  .brand-gradient {
    background: linear-gradient(to right, var(--primary), var(--secondary));
  }
`


5. Chat Features
5.1 Feature Toggles
features: {
  showPrompts: boolean;       // Display MCP prompts
  showResources: boolean;     // Display MCP resources
  showTools: boolean;         // Display available tools
  enableMarkdown: boolean;    // Render markdown in responses
  enableCodeHighlight: boolean; // Syntax highlighting
  enableFileDownload: boolean;  // Allow file downloads
  enableChatHistory: boolean;   // Persist chat locally
  enableChatExport: boolean;    // Export chat as JSON
}
5.2 Chat Behavior
chat: {
  welcomeMessage: string;     // "Hello! How can I help?"
  placeholder: string;        // Input placeholder text
  maxMessageLength: number;   // Default: 4000
  enableImageUpload: boolean; // Show image button
  enableVoiceInput: boolean;  // Show voice button
  suggestedPrompts: string[]; // Quick action suggestions
}
5.3 Markdown Rendering
Headers (h1-h6)
Bold, italic, strikethrough
Code blocks with syntax highlighting
Inline code
Lists (ordered, unordered)
Links
Tables
Blockquotes


6. Security Features
6.1 Security Configuration
security: {
  enableRateLimit: boolean;      // Enable rate limiting
  maxRequestsPerMinute: number;  // Default: 60
  sanitizeInput: boolean;        // XSS prevention
  allowedOrigins: string[];      // CORS configuration
}
6.2 Security Headers
Applied via Next.js middleware:

Header
Value
Purpose
Strict-Transport-Security
max-age=31536000; includeSubDomains
Force HTTPS
X-Frame-Options
DENY
Prevent clickjacking
X-Content-Type-Options
nosniff
Prevent MIME sniffing
X-XSS-Protection
1; mode=block
XSS filter
Referrer-Policy
strict-origin-when-cross-origin
Referrer control
Permissions-Policy
camera=(), microphone=()...
Feature policy

6.3 Input Sanitization
HTML entity encoding
Script tag removal
XSS pattern detection
SQL injection prevention
6.4 API Key Security
Keys stored in environment variables
Never exposed to client
Server-side only access
No user API key input


7. Mobile Optimization
7.1 Responsive Breakpoints
Breakpoint
Screen Size
Adjustments
sm
< 640px
Mobile-first layout
md
640px - 1024px
Tablet optimizations
lg
> 1024px
Desktop full experience

7.2 Mobile Features
Touch-optimized buttons (44px minimum)
Safe area insets for notched devices
Auto-collapsing elements
Optimized font sizes
Mobile-friendly inputs
Swipe gestures (future)


NitroCloud Integration
8. Managed Deployment
NitroChat is deployable as a managed service through NitroCloud.
8.1 Deployment Types
enum DeploymentType {
  MCP = 'mcp',           // NitroStack MCP server
  NITROCHAT = 'nitrochat' // NitroChat client
}
8.2 Configuration Management
NitroCloud stores NitroChat configurations per project:

interface NitroChatConfig {
  project: ObjectId;        // Linked project
  organization: ObjectId;   // Owner organization
  
  branding: BrandingConfig;
  theme: ThemeConfig;
  mcp: MCPConfig;
  chat: ChatConfig;
  ai: AIConfig;
  features: FeaturesConfig;
  ui: UIConfig;
  security: SecurityConfig;
  analytics?: AnalyticsConfig;
  persistence: PersistenceConfig;
  
  customCss?: string;
  isDeployed: boolean;
  deployedUrl?: string;
}
8.3 NitroCloud API Endpoints
Endpoint
Method
Description
/nitrochat/themes
GET
List available themes
/nitrochat/project/:id
GET
Get config for project
/nitrochat/project/:id
POST
Create/update config
/nitrochat/project/:id
PUT
Update config

9. Deployment Infrastructure
9.1 Knative Deployment
NitroChat deployments run on Knative with:

Auto-scaling (0 to N pods)
Per-revision traffic routing
Automatic HTTPS
Custom domain support
9.2 Deployment Configuration
interface DeploymentConfig {
  runtime: string;           // 'node20'
  region: string;            // 'us-central1'
  environmentVariables: Record<string, string>;
  instances: number;         // Min instances
  memoryMb: number;          // Memory allocation
  timeoutSeconds: number;    // Request timeout
}
9.3 Environment Variables
At deployment, these are injected:

Variable
Source
Purpose
NEXT_PUBLIC_MCP_SERVER_URL
Project live URL
MCP server connection
NEXT_PUBLIC_MCP_API_KEY
Project config
API authentication
NEXT_PUBLIC_OPENAI_API_KEY
Organization secrets
OpenAI provider
NEXT_PUBLIC_GEMINI_API_KEY
Organization secrets
Gemini provider
NEXT_PUBLIC_APP_NAME
Branding config
App display name
NEXT_PUBLIC_APP_TAGLINE
Branding config
App tagline



10. Monitoring & Logs
10.1 Real-time Logs
NitroCloud provides real-time log streaming for NitroChat deployments:

interface LogEntry {
  timestamp: string;
  level: 'info' | 'warn' | 'error' | 'debug';
  message: string;
  source: string;
  metadata?: Record<string, any>;
}

Log Sources:

Application logs (console output)
Request/response logs
Error stack traces
MCP connection logs
10.2 Monitoring Metrics
Metric
Description
Request rate
Requests per second
Latency (p50, p95, p99)
Response time percentiles
Error rate
% of 4xx/5xx responses
CPU usage
Percentage of allocated CPU
Memory usage
Percentage of allocated memory
Pod count
Active/ready/desired instances

10.3 ClickHouse Integration
Metrics stored in ClickHouse for:

Historical analysis
Custom queries
Dashboard visualization
Alerting triggers


11. NitroCloud Frontend Pages
NitroCloud provides management UI for NitroChat instances:

Page
Path
Purpose
Overview
/nitrochat/[id]
Instance dashboard
Settings
/nitrochat/[id]/settings
Branding & config
Auth
/nitrochat/[id]/auth
OAuth configuration
Logs
/nitrochat/[id]/logs
Real-time log viewer
Monitoring
/nitrochat/[id]/monitoring
Metrics dashboard
Domains
/nitrochat/[id]/domains
Custom domain setup
Access
/nitrochat/[id]/access
Access control
Analytics
/nitrochat/[id]/analytics
Usage analytics
Database
/nitrochat/[id]/database
Chat persistence config
Files
/nitrochat/[id]/files
File sharing config



Technical Stack
Core Technologies
Technology
Version
Purpose
Next.js
14.x
React framework with App Router
TypeScript
5.x
Type safety
Tailwind CSS
3.x
Utility-first styling
Zustand
4.x
State management
Lucide React
-
Icon library

Fonts
Font
Usage
Inter
UI text (400, 500, 600, 700)
JetBrains Mono
Code blocks

Build Output
Metric
Value
First Load JS
~103 KB
Main Page
~16 KB
Shared Chunks
~87 KB



Configuration File Reference
Complete nitrochat.config.ts:

export interface NitroChatConfig {
  branding: {
    name: string;
    tagline: string;
    logo?: string;
    favicon?: string;
  };

  theme: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    foreground: string;
    muted: string;
    border: string;
    card: string;
    error: string;
    success: string;
    warning: string;
  };

  mcp: {
    serverUrl: string;
    apiKey?: string;
    timeout?: number;
  };

  chat: {
    welcomeMessage: string;
    placeholder: string;
    maxMessageLength: number;
    enableImageUpload: boolean;
    enableVoiceInput: boolean;
    suggestedPrompts: string[];
  };

  ai: {
    defaultProvider: 'openai' | 'gemini';
    enableProviderSwitch: boolean;
    openai: { enabled: boolean };
    gemini: { enabled: boolean };
  };

  features: {
    showPrompts: boolean;
    showResources: boolean;
    showTools: boolean;
    enableMarkdown: boolean;
    enableCodeHighlight: boolean;
    enableFileDownload: boolean;
    enableChatHistory: boolean;
    enableChatExport: boolean;
  };

  ui: {
    layout: 'centered' | 'fullwidth';
    maxWidth: string;
    borderRadius: 'none' | 'sm' | 'md' | 'lg' | 'xl';
    fontSize: 'sm' | 'base' | 'lg';
    animationsEnabled: boolean;
  };

  security: {
    enableRateLimit: boolean;
    maxRequestsPerMinute: number;
    sanitizeInput: boolean;
    allowedOrigins: string[];
  };

  analytics?: {
    enabled: boolean;
    trackingId?: string;
  };

  customCss?: string;
}


Deployment Options
1. Standalone Deployment
# Install dependencies
npm install

# Configure environment
cp .env.example .env.local

# Development
npm run dev  # http://localhost:3003

# Production build
npm run build
npm run start
2. Docker Deployment
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3003
CMD ["npm", "start"]
3. NitroCloud Managed Deployment
Create project in NitroCloud dashboard
Configure NitroChat settings (branding, theme, features)
Link to MCP server project
Deploy with one click
Optionally configure custom domain


Summary
NitroChat provides:

Category
Features
Chat Interface
Real-time messaging, tool execution, markdown rendering
MCP Integration
Full protocol support via SSE, auto-reconnection
AI Providers
OpenAI + Gemini with seamless switching
Branding
White-label ready with 11 customizable colors
Security
Rate limiting, XSS prevention, HTTPS, CORS
Mobile
Responsive design, touch optimization, safe areas
Deployment
Standalone, Docker, or NitroCloud managed
Monitoring
Real-time logs, metrics, ClickHouse analytics
Management
Full NitroCloud UI for configuration




NitroChat: Production-ready AI chat client for MCP servers.

