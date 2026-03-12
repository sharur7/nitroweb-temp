NitroStudio Feature Specification
Version: 1.0
Last Updated: January 14, 2026
Purpose: Product feature reference for internal teams and competitor analysis


Table of Contents
Product Overview
Core Features
Feature Deep Dive
Platform Support
Technical Specifications



1. Product Overview
NitroStudio is a professional development environment for building, testing, and debugging MCP (Model Context Protocol) servers. It serves as the primary interface for developers working with NitroStack projects.
Value Proposition
For
Value
Individual Developers
Visual testing of MCP tools without writing test code
Teams
Shared debugging environment for MCP projects
AI Builders
Real-time chat interface to test AI tool integrations
Enterprise
Governance and audit trail for AI tool usage

Key Differentiators
🎯 Purpose-built for MCP - Not a generic AI chat, optimized for MCP development
🎨 Widget System - Live preview of custom UI components
🔊 Voice-First - Full voice interaction with speech-to-text and text-to-speech
📊 Operations Canvas - Visual flow diagram of AI reasoning
🔗 Multi-Project - Connect to multiple MCP servers simultaneously
Generate MCP App - Convert existing REST APIs (Swagger URL or Postman Collection) into a scaffolded MCP server using AI-enhanced tool generation
🔌 Marketplace  - Instantly connect to pre-built MCP servers for popular products (GitHub, Figma, Linear, Jira, Supabase, Vercel and more) directly from the launcher


2. Core Features
Feature Matrix
Category
Feature
Status
Description
Generate MCP Apps
Custom (Swagger/OpenAPI)
✅ Live
Enter a Swagger/OpenAPI URL; NitroStudio auto-detects endpoints and generates typesafe MCP tools


Postman Import
✅ Live
Drag-and-drop or upload a Postman Collection JSON (v2.0/v2.1) to extract API definitions


AI-Enhanced Generation
✅ Live
AI automatically detects endpoints and generates typesafe, well-described MCP tools


MCP Scaffold Output
✅ Live
Produces a complete NitroStack project with each selected API endpoint as an MCP tool
Marketplace
Template Library
✅ Live
Browse pre-built MCP servers for popular products


One-Click Connect
✅ Live
Connect to any template server directly from the launcher


Category Browsing
✅ Live
Filter by category: Dev Tools, Design, Project Mgmt, Database, DevOps


Full Studio Access
✅ Live
Connected servers work with Chat, Inspector, Test Cases, and Ops Canvas
Project Management
Project Selector
✅ Live
Browse and connect to NitroStack projects


Multi-Project Tabs
✅ Live
Connect to multiple projects simultaneously


"All" Mode
✅ Live
Aggregate view across all connected projects


Recent Projects
✅ Live
Quick access to previously opened projects
MCP Inspector
Tools List
✅ Live
View all available MCP tools with schemas


Resources List
✅ Live
View all MCP resources


Prompts List
✅ Live
View and execute MCP prompts


Tasks List
✅ Live
View and monitor all MCP tasks with status tracking


Task Detail 
✅ Live
Inspect task progress, timeline, and results


Task Filtering
✅ Live
Filter tasks by status: Working, Completed, Failed, Cancelled


Tool Execution
✅ Live
Execute tools with form-based input


Visual Canvas
✅ Live
Interactive node-based view of MCP entities
AI Chat
Chat Interface
✅ Live
Conversational AI with tool calling


Tool Calling
✅ Live
LLM automatically invokes MCP tools


Streaming Responses
✅ Live
Real-time response streaming


Context History
✅ Live
Multi-turn conversation with memory


Token Optimization
✅ Live
Automatic context window management
Skills 
Skill List
✅ Live
Browse and manage skills stored in ~/.mcpjam/skills/


Skill Viewer 
✅ Live


Render skill markdown with Purpose, Core Rules, and Workflow sections


Code View 
✅ Live


View raw skill source via toggle


Skill Copy 
✅ Live


Copy skill content to clipboard


Skill Delete 
✅ Live


Remove skills from the skill library
Voice Mode
Speech-to-Text
✅ Live
Voice input via Web Speech API


Text-to-Speech
✅ Live
Voice output via ElevenLabs


Multi-Language
✅ Live
7 languages supported (EN, HI, ES, FR, DE, JA, ZH)


Voice Orb UI
✅ Live
Full-screen voice interaction overlay
Widgets
Widget Renderer
✅ Live
Display custom UI from tool results


Widget Gallery
✅ Live
Browse and preview available widgets


Fullscreen Mode
✅ Live
Expand widgets for detailed view


Error Boundaries
✅ Live
Graceful handling of widget errors
Operations
Ops Canvas
✅ Live
React Flow visualization of AI reasoning


Turn Tracking
✅ Live
Track each step of conversation


Latency Metrics
✅ Live
Per-operation timing data
Developer Tools
Real-time Logs
✅ Live
SSE-based log streaming


Health Checks
✅ Live
Service health monitoring


Ping Testing
✅ Live
Latency testing with history
Authentication
OAuth 2.1
✅ Live
Full OAuth flow with PKCE


JWT Support
✅ Live
Manual token entry


API Key Support
✅ Live
API key authentication
Test Case
Scenario Builder
✅ Live
Define test scenarios with user prompt, tools triggered, and arguments


Expected Output
✅ Live
Specify expected tool calls and argument values per scenario


Manual Run
✅ Live
Execute individual test cases with one click and view pass/fail


Run All
✅ Live
Execute all test cases simultaneously via Auto Router


Results & Runs 
✅ Live
History of test executions with per-scenario pass/fail status


AI Test Generator
✅ Live
Auto-generate scenario sets from tool schemas using AI


Raw Code View 
✅ Live
Inspect underlying test definition code for each scenario


NEG/POS Tagging 
✅ Live
Tag scenarios as positive (expected success) or negative (expected failure)
Settings
LLM Configuration
✅ Live
Provider and model selection


Voice Settings
✅ Live
Language and voice configuration


OAuth Configuration
✅ Live
Server and client setup



3. Feature Deep Dive
3.1 Project Management
Project Selector
The entry point for NitroStudio. Users can:

Browse File System - Navigate directories to find NitroStack projects
Validate Projects - Automatic detection of valid NitroStack projects
Quick Connect - One-click connection to selected project
Recent Projects - History of previously opened projects for quick access

Supported Project Detection:
├── package.json with "nitrostack" dependency
├── tsconfig.json with decoratorMetadata
├── src/ directory with tool/resource files
└── .env file (optional, for OAuth projects)
Multi-Project System
Unique capability to work with multiple MCP servers simultaneously:

Feature
Description
Tab System
Each connected project appears as a tab
Project Switcher
Dropdown in sidebar to switch between projects
"All" Mode
Aggregate view showing tools/resources from all projects
Independent Sessions
Each project maintains its own MCP connection
Process Management
Automatic lifecycle management of MCP server processes

Connection Management
Auto Widget Server - Automatically starts widget dev server if project has widgets
Dynamic Port Allocation - Finds available ports if defaults are in use
Graceful Shutdown - Kills all child processes on project close or app exit
Exit Confirmation - Warns user before closing with active connections


3.2 MCP Inspector
App Canvas (Home Page)
Interactive visual representation of the MCP server's capabilities:

┌─────────────────────────────────────────────────────────────┐
│                      App Canvas                              │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│    ┌──────┐     ┌──────┐     ┌──────┐     ┌──────┐         │
│    │ Tool │     │ Tool │     │ Tool │     │ Tool │         │
│    │  1   │────▶│  2   │────▶│  3   │────▶│  4   │         │
│    └──────┘     └──────┘     └──────┘     └──────┘         │
│                                                              │
│    ┌────────────┐     ┌────────────┐                        │
│    │  Resource  │     │  Resource  │                        │
│    │     1      │     │     2      │                        │
│    └────────────┘     └────────────┘                        │
│                                                              │
│    ┌────────────┐                                            │
│    │   Prompt   │                                            │
│    │     1      │                                            │
│    └────────────┘                                            │
│        │                                                              │
│    ┌────────────┐                                            │
│    │    Task    │                                            │
│    │     1      │                                            │
│    └────────────┘                                            │
                                                      │
└─────────────────────────────────────────────────────────────┘
Tools Page
Detailed view and execution environment for MCP tools:

Sub-Feature
Description
Tool List
Searchable list of all available tools
Tool Cards
Rich cards showing name, description, input schema
Schema Viewer
JSON schema visualization for tool inputs
Tool Executor
Side drawer with form-based input for execution
Result Viewer
JSON and widget rendering for tool outputs
Widget Preview
If tool has associated widget, renders inline


Tool Executor Form Generation:

Automatically generates form fields from JSON schema
Supports: string, number, boolean, enum, array, object
Marks required fields with asterisk
Shows field descriptions as placeholders
Resources Page
View and browse MCP resources:

Sub-Feature
Description
Resource List
All registered MCP resources
URI Display
Shows resource URI for each item
Content Preview
View resource content (coming soon)
Widget Gallery
Separate section showing available widgets


Widget Gallery Features:

Lists all widgets from connected project
Shows widget metadata (name, description, tags)
Multiple example data sets per widget
Live preview with switchable examples
Prompts Page
Execute and test MCP prompts:

Sub-Feature
Description
Prompt List
All registered MCP prompts
Argument Form
Dynamic form based on prompt arguments
Execution
Run prompts and view results
Result Display
Shows generated messages from prompt






Sub-Feature
Description
Task List
Searchable list of all tasks with status badges
Status Filters
Filter tabs: All, Working, Completed, Failed, Cancelled , with live counts
Task Cards
Shows task name, project, status badge, error preview, and relative timestamp
Task Detail Panel
Full detail view: task ID, tool name, status, error message or result
Timeline
Created and Last Updated timestamps for each task
Task Deletion
Delete individual tasks via trash icon



Sub-Feature
Badge Color
Description
Working
Blue
Task is currently executing in the background
Completed
Green
Task finished successfully
Failed
Red
Task encountered an error during execution
Cancelled
Grey
Task was cancelled by the client before completion




3.3 AI Chat Interface
The flagship feature - conversational AI that can call MCP tools.
Chat Features
Feature
Description
Message Input
Multi-line text input with keyboard shortcuts
File Upload
Attach images for vision-capable models
Tool Selection
View and manage which tools AI can use
Prompt Insertion
Quick-insert prompts into conversation
Clear Chat
Reset conversation history

LLM Integration
Provider
Models
Status
Gemini
gemini-2.0-flash-exp, gemini-1.5-pro, gemini-1.5-flash
✅ Live
OpenAI
gpt-4o, gpt-4-turbo, gpt-3.5-turbo
✅ Live
NitroCloud
All models via gateway
🔜 Planned


Tool Calling Flow:

1. Active skill injected as system instruction (if a skill is selected)
2. User sends message
3. LLM analyzes and decides to call tool(s)
4. Studio executes tool via MCP
5. Tool result sent back to LLM
6. LLM checks skill workflow for next required step
7. LLM generates final response
8. Widget rendered (if applicable)

Tool Calling Flow:

1. User sends message 
2. LLM calls a task-enabled tool with task: {} parameter 
3. Server returns taskId immediately , no waiting 
4. Studio polls tasks/get for status and progress updates 
5. Progress messages stream into the chat as status updates 
6. On completion, Studio calls tasks/result to retrieve final output 
7. LLM generates final response using the task result 8. Widget rendered (if applicable)

Token Optimization
Automatic context management to reduce API costs:

Optimization
Description
Sliding Window
Keeps last 20 messages in context
Result Truncation
Large tool results truncated to 2000 chars
Widget Strip
Removes widget data from tool calls (UI-only)
File Handling
Old images removed, replaced with "[Image was attached]"

Message Types
Type
Rendering
User
Plain text with optional image attachment
Assistant
Markdown with syntax highlighting
Tool Call
Collapsible card showing tool name and arguments
Tool Result
JSON viewer + Widget renderer (if applicable)
Error
Red-bordered error message
Task Update
Progress message card showing current status and statusMessage
Task Result
Final task output displayed as JSON viewer + Widget renderer (if applicable)




3.4 Skills
Skills are reusable, markdown-based instruction sets that guide the AI agent through multi-step workflows. They define purpose, core rules, and step-by-step procedures that the LLM follows when executing complex, multi-tool operations. Skills are stored locally at ~/.mcpjam/skills/ and loaded automatically into NitroStudio.

# Skill Title
 ## Purpose
This skill guides the LLM through the correct step-by-step workflow to: 
1. First objective 
2. Second objective 
3. Third objective This skill ensures tools are called one at a time and in the correct order. 

## Core Rules 
- IMPORTANT: Only call one tool per turn. 
- Never batch tool calls. 
- Always wait for tool response before proceeding. 
- If required information is missing, ask the user before calling a tool. 

## Workflow 
### Step 1 , Step Title If the user does not specify X: 
1. Call `tool_name` 
2. If none exist → ask user 
3. If creating → call `create_tool`


3.5 Voice Mode
Full voice interaction for hands-free operation.
Voice Input (Speech-to-Text)
Technology: Web Speech API (browser-based)
Languages: 7 supported (English, Hindi, Spanish, French, German, Japanese, Chinese)
Features:
Continuous listening with interim results
Auto-send after silence detection
Visual feedback with transcript display
Manual send button option
Voice Output (Text-to-Speech)
Technology: ElevenLabs API
Models:
eleven_flash_v2_5 for English
eleven_multilingual_v2 for other languages
Features:
Real-time streaming audio
Language-specific voice selection
Interruptible playback
Queue management for long responses
Voice Orb UI
Full-screen overlay for voice-first interaction:

┌─────────────────────────────────────────┐
│                                         │
│              ╭─────────╮                │
│             │           │               │
│             │  🎙️ Orb   │  ← Animated  │
│             │           │     based on  │
│              ╰─────────╯     state      │
│                                         │
│         "Hi! How can I help?"           │
│                                         │
│    [Voice-Only]  [Voice+Chat]           │
│                                         │
└─────────────────────────────────────────┘

States:
- Idle: Pulsing glow
- Listening: Growing/shrinking animation
- Thinking: Spinning animation
- Speaking: Wave animation
Voice Settings
Language preset selection (quick toggle)
ElevenLabs API key configuration
Voice model selection
Input/output language independent configuration


3.6 Operations Canvas
Visual debugging tool showing AI reasoning flow.
Node Types
Node
Color
Description
User Prompt
Blue
User's input message
LLM Call
Purple
Call to LLM API
Tool Call
Orange
MCP tool execution
Tool Result
Green
Tool response
Task Progress
Amber
Async task status update / progress event
Task Result
Green
Final task completion response
Widget Render
Cyan
Widget rendering event
LLM Response
Purple
Final LLM response

Canvas Features
Feature
Description
Horizontal Layout
Left-to-right flow visualization
Animation
Nodes animate as they're added
Edge Connections
Animated edges showing data flow
Node Detail Panel
Click node to see full data
Summary Bar
Quick stats (turn count, duration, tokens)
Play/Pause
Pause real-time updates
Fullscreen
Expand to full viewport
Reset
Clear current session
Test Run Mode
When triggered from Test Cases, canvas shows the full tool call flow for that test run, allowing visual inspection of argument passing and result flow

Turn Tracking
Each conversation turn is tracked:

interface OpsTurn {
  id: string;
  startTime: number;
  endTime?: number;
  nodes: OpsNode[];
  edges: OpsEdge[];
  tokenUsage?: {
    prompt: number;
    completion: number;
    total: number;
  };
}


3.7 Widget System
Custom UI rendering for tool outputs.
Widget Architecture
Tool Definition → Widget URI → Widget Component → Rendered UI
Widget Features
Feature
Description
iframe Rendering
Widgets render in isolated iframe
Dynamic Data
Tool result passed to widget via postMessage
Error Boundary
Graceful fallback for widget errors
Fullscreen
Expand any widget to full viewport
Auto-Height
Widget communicates height for auto-sizing
Multiple Instances
Same widget can render multiple times

Widget in Chat
When a tool has an associated widget:

Tool result displayed as JSON (collapsible)
Widget rendered below result
Expand button for fullscreen view
Widget Gallery (Resources Page)
Lists all widgets from connected project
Shows metadata (name, description)
Multiple example datasets per widget
Live preview with example switching


3.8 Developer Tools
Real-Time Logs
Live log streaming from MCP server:

Feature
Description
SSE Connection
Server-Sent Events for real-time updates
Level Filtering
Filter by info/warn/error/debug
Auto-Scroll
Automatically scrolls to new logs
Copy
Copy logs to clipboard
Download
Export logs as JSON
Clear
Clear current log buffer
Pause/Resume
Toggle live streaming


Log Entry Format:

{
  "timestamp": "2026-01-14T10:30:45.123Z",
  "level": "info",
  "message": "Tool executed: search_flights",
  "data": { "duration": 1234 }
}
Health Checks
Service health monitoring:

Status
Icon
Description
Up
✅
Service healthy
Degraded
⚠️
Partial functionality
Down
❌
Service unavailable
Unknown
❓
No data available


Auto-refresh every 30 seconds
Shows individual check details
Overall health status indicator
Ping Testing
Network latency testing:

Feature
Description
Manual Ping
Click to send ping
Latency Display
Shows current latency
History Graph
Visual history of pings
Statistics
Min/Max/Average latency
Color Coding
Green (<100ms), Yellow (<500ms), Red (>500ms)



3.9 Authentication
Support for OAuth 2.1 secured MCP servers.
OAuth 2.1 Flow
Full RFC-compliant implementation:

1. Discovery
   └── Fetch /.well-known/oauth-protected-resource
   └── Fetch /.well-known/oauth-authorization-server

2. Registration (Dynamic Client)
   └── POST to registration endpoint
   └── Receive client_id, client_secret

3. Authorization
   └── Generate PKCE code_verifier + code_challenge
   └── Open browser to authorization URL
   └── User authenticates with IdP

4. Callback
   └── Receive authorization code
   └── Exchange for access_token

5. Token Storage
   └── Store token in Zustand store
   └── Auto-attach to tool calls
Supported Auth Methods
Method
Description
OAuth 2.1 Discovery
Full automatic discovery flow
Manual Client Config
Enter client_id/secret manually
JWT Token
Paste existing JWT token
API Key
Simple API key authentication

Desktop Deep Linking
Custom URL scheme: nitrostudio://oauth/callback
Handles OAuth callback in desktop app
Supports both browser and desktop redirect URIs



3.10 Test Cases

Test Cases is a structured testing environment for validating that MCP tools and tasks behave correctly across a defined set of scenarios. Each test case specifies a natural language scenario, the exact user prompt that triggers it, which tool or task should be called, and what arguments and outputs are expected. Tests can be run individually or all at once, and results are tracked in a persistent run history.

Section
Description
Scenario 
A plain-English description of the use case being tested (e.g. "The user provides filter criteria that fall outside the valid parameter ranges")
User Prompt 
The exact message the user would send to trigger the test (e.g. "Show me pizza shops with a rating of at least 6 and max price of 5") 
Tool Triggered
Which tool or task should be called , specified by tool name (e.g. `show_pizza_list`) 
Arguments
The key-value pairs the tool should receive, with field descriptions shown inline (e.g. `maxPrice: 3 , Maximum price level (1-3)`)



3.11 Generate MCP Apps
Tab 1 , Custom: User provides a Swagger/OpenAPI URL (e.g. https://api.example.com/swagger.json). NitroStudio fetches the spec, uses AI to detect endpoints, and generates typesafe MCP tools automatically. Callout: AI-Enhanced Generation , "NitroStudio will automatically detect endpoints and generate typesafe MCP tools for your API."
Tab 2 , Postman: User drags and drops or clicks to upload a Postman Collection JSON export file. Supports v2.0 and v2.1 format. Once uploaded, NitroStudio parses all requests and treats each as a candidate tool.
Shared flow after import (both tabs): After clicking Continue → user selects which endpoints to include → sets project name → generation runs → a fully scaffolded NitroStack project is created and can be immediately opened in Studio.
Tool Abstraction note: Each generated tool wraps the original HTTP call. The AI sees a named, typed MCP tool; the underlying REST API request still executes unchanged.

Sub Feature
Description
Custom Tab (Swagger URL)
Enter URL to OpenAPI/Swagger spec; AI parses and generates tools
Postman Tab (File Upload)
Drag-drop Postman Collection JSON v2.0/v2.1 
AI-Enhanced Generation
Which tool or task should be called , specified by tool name (e.g. `show_pizza_list`) 
Endpoint Selector
The key-value pairs the tool should receive, with field descriptions shown inline (e.g. `maxPrice: 3 , Maximum price level (1-3)`)
Project Name Config
Set the name of the generated NitroStack project
MCP Scaffold Output
Full project folder generated, ready to open in NitroStudio
Tool Abstraction Layer
APIs become MCP tools; HTTP calls remain intact underneath


3.11.1  Marketplace
Marketplace is the third tab in the Generate MCP App modal. Rather than importing your own APIs, users browse a curated library of pre-configured MCP server integrations for popular products. NitroStudio acts as the MCP client.


3.12 Settings
LLM Configuration
Provider selection (Gemini/OpenAI)
Model selection per provider
API key storage
Default model preference
Voice Settings
ElevenLabs API key
Language preset selection
Voice model selection
Input/output language configuration
OAuth Settings
Server URL configuration
Client registration
Token management
Discovery status
Connection Settings
View current connection status
Ping statistics
Disconnect option


4. Platform Support
Desktop Application
Platform
Status
Distribution
macOS (ARM64)
✅ Live
DMG installer
macOS (x64)
✅ Live
DMG installer
Windows
🔜 Planned
NSIS installer
Linux
🔜 Planned
AppImage/deb

Desktop Features
Native window management
System tray icon
Deep linking (nitrostudio://)
File system access
Bundled Node.js runtime
Web Application
Full feature parity (except voice in some browsers)
PWA support (planned)
No installation required
Requirements
Component
Requirement
Node.js
v18+ (bundled in desktop)
Browser
Chrome 90+, Safari 15+, Firefox 90+
macOS
11.0+ (Big Sur)
Windows
10+ (planned)
Linux
Ubuntu 20.04+ (planned)



5. Technical Specifications
Architecture
┌─────────────────────────────────────────────────────────────┐
│                     NitroStudio Desktop                      │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────┐    │
│  │              Next.js Frontend (React 18)             │    │
│  │  ├── Pages (App Router)                              │    │
│  │  ├── Components (25+ custom components)              │    │
│  │  ├── State (Zustand stores)                          │    │
│  │  └── Styling (Tailwind CSS)                          │    │
│  └─────────────────────────────────────────────────────┘    │
│                            │                                 │
│  ┌─────────────────────────────────────────────────────┐    │
│  │           Next.js API Routes (Node.js)               │    │
│  │  ├── /api/project/* (connection management)          │    │
│  │  ├── /api/tools/* (MCP tool calls)                   │    │
│  │  ├── /api/chat (LLM streaming)                       │    │
│  │  ├── /api/logs/stream (SSE logs)                     │    │
│  │  └── /api/auth/* (OAuth flows)                       │    │
│  └─────────────────────────────────────────────────────┘    │
│                            │                                 │
│  ┌─────────────────────────────────────────────────────┐    │
│  │                 Tauri (Rust Shell)                   │    │
│  │  ├── Window management                               │    │
│  │  ├── Deep link handling                              │    │
│  │  ├── Node.js detection                               │    │
│  │  └── Process management                              │    │
│  └─────────────────────────────────────────────────────┘    │
│                            │                                 │
│  ┌─────────────────────────────────────────────────────┐    │
│  │           Bundled Node.js Runtime                    │    │
│  │  ├── node-v20-darwin-arm64                           │    │
│  │  ├── node-v20-darwin-x64                             │    │
│  │  └── npm (for package management)                    │    │
│  └─────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
Key Dependencies
Dependency
Version
Purpose
Next.js
14.2.5
React framework
React
18.3.1
UI library
Tauri
2.9.6
Desktop shell
Zustand
4.5.0
State management
React Flow
11.11.4
Ops canvas
@modelcontextprotocol/sdk
1.0.4
MCP client
Tailwind CSS
3.4.4
Styling

State Management
Store
Purpose
useStudioStore
Chat, tools, resources, prompts, tasks, skills, settings
useProjectStore
Multi-project tabs, connection state
useOpsStore
Operations canvas data





Appendix A: Glossary
Term
Definition
MCP
Model Context Protocol - Standard for AI tool communication
Generate MCP App
A launcher-level feature that converts existing REST APIs , via Swagger/OpenAPI URL or Postman Collection , into a scaffolded NitroStack MCP project, using AI to auto-detect endpoints and generate typesafe tools
Marketplace
A tab within the Generate MCP App launcher that provides a curated library of pre-built MCP server integrations for popular products; NitroStudio connects as an MCP client without generating any project scaffold
Tool
Function that AI can call to perform actions
Resource
Data source that MCP server provides
Prompt
Pre-defined message template
Skill
A markdown-based instruction set stored locally that guides the LLM through multi-step, multi-tool workflows with enforced ordering and rules
Test Case
A defined scenario that specifies a user prompt, expected tool or task to be triggered, input arguments, and expected output , used to validate MCP tool behaviour 
Widget
Custom UI component for tool outputs
Ops
Operations - tracking AI reasoning flow




Document maintained by NitroStack Product Team
For questions: team@nitrostack.ai


