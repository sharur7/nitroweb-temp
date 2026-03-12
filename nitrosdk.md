NitroStack SDK - Feature Specification
Product Overview
NitroStack is a batteries-included TypeScript framework for building production-ready MCP (Model Context Protocol) servers. It provides a declarative, decorator-based programming model inspired by NestJS, combined with a comprehensive authentication system, widget UI framework, visual development environment (Studio), and production-grade tooling.
Core Value Proposition
NitroStack solves the key pain points developers face when building MCP servers:

Pain Point
NitroStack Solution
Boilerplate and wiring
Decorator-based declarative model with modules
Auth and security complexity
Drop-in JWT, OAuth 2.1, and API Key modules
Testing UX
Visual Studio for testing tools, resources, prompts, tasks
Async operations
MCP Tasks for long-running, cancellable, progress-reporting tool calls


Performance and reliability
Built-in caching, rate limiting, health checks
Developer experience
Hot reload, CLI generators, starter templates

System Requirements
Node.js: >= 18.0.0 (LTS versions recommended)
npm: >= 9.0.0
Tested on Node.js 18.x, 20.x, and 22.x


Package Architecture
The NitroStack ecosystem consists of multiple npm packages:

┌─────────────────────────────────────────────────────────────────────────────┐
│                          NitroStack Ecosystem                                │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────────────────┐  │
│  │  @nitrostack/   │  │  @nitrostack/   │  │       NitroStudio           │  │
│  │      cli        │  │     widgets     │  │   (Standalone App)          │  │
│  │                 │  │                 │  │                             │  │
│  │  • init         │  │  • React hooks  │  │  • Visual tool testing      │  │
│  │  • dev          │  │  • SDK utils    │  │  • Chat interface           │  │
│  │  • build        │  │  • Types        │  │  • Resource browser         │  │
│  │  • generate     │  │  • Metadata     │  │  • Logs viewer 
                         
           │  │                                    . Tasks Monitor

│  │  • Templates    │  │                 │  │  • Desktop app (Tauri)      │  │
│  └────────┬────────┘  └────────┬────────┘  └──────────────┬──────────────┘  │
│           │                    │                          │                  │
│           └────────────────────┼──────────────────────────┘                  │
│                                │                                             │
│                    ┌───────────▼───────────┐                                 │
│                    │      nitrostack       │                                 │
│                    │     (Core SDK)        │                                 │
│                    │                       │                                 │
│                    │  • Server             │                                 │
│                    │  • Decorators         │                                 │
│                    │  • Module System      │                                 │
│                    │  • Auth (JWT/OAuth)   │                                 │
│                    │  • Guards/Pipes 
 
     │                   . Tasks

│                    │  • Transports         │                                 │
│                    └───────────┬───────────┘                                 │
│                                │                                             │
│                    ┌───────────▼───────────┐                                 │
│                    │  @modelcontextprotocol│                                 │
│                    │         /sdk          │                                 │
│                    │  (Official MCP SDK)   │                                 │
│                    └───────────────────────┘                                 │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘

Package
npm
Version
Purpose
nitrostack
nitrostack
1.0.83
Core SDK framework
@nitrostack/cli
@nitrostack/cli
0.1.x
CLI tools and templates
@nitrostack/widgets
@nitrostack/widgets
1.0.x
Widget SDK for React UIs



Core Features
1. Declarative Decorator System
NitroStack uses TypeScript decorators to define MCP server components with minimal boilerplate.
1.1 Tool Decorator (@Tool)
Tools are the primary way to expose functionality to MCP clients.

import { Tool, z, ExecutionContext } from 'nitrostack';

export class CalculatorTools {
  @Tool({
    name: 'add_numbers',
    description: 'Add two numbers together',
    inputSchema: z.object({
      a: z.number().describe('First number'),
      b: z.number().describe('Second number'),
    }),
    metadata: {
      category: 'math',
      tags: ['calculator', 'arithmetic'],
    },
  })
  async addNumbers(input: { a: number; b: number }, ctx: ExecutionContext) {
    return { result: input.a + input.b };
  }
}

Features:

Zod schema validation with type inference
Optional metadata for categorization
Built-in rate limiting configuration
Example data for documentation
Automatic JSON schema generation
1.2 Resource Decorator (@Resource)
Resources expose data that clients can read.

@Resource({
  uri: 'db://users/schema',
  name: 'User Schema',
  description: 'Database schema for users table',
  mimeType: 'application/json',
  metadata: {
    cacheable: true,
    cacheMaxAge: 3600,
  },
})
async getUserSchema(ctx: ExecutionContext) {
  return {
    columns: [
      { name: 'id', type: 'integer', primary: true },
      { name: 'email', type: 'string', unique: true },
      { name: 'name', type: 'string' },
    ]
  };
}
1.3 Prompt Decorator (@Prompt)
Prompts define reusable prompt templates.

@Prompt({
  name: 'code-review',
  description: 'Generate a code review for the given code',
  arguments: [
    { name: 'code', description: 'Code to review', required: true },
    { name: 'language', description: 'Programming language', required: false },
  ],
})
async codeReviewPrompt(args: { code: string; language?: string }, ctx: ExecutionContext) {
  return [
    { role: 'system', content: 'You are an expert code reviewer...' },
    { role: 'user', content: `Review this ${args.language || ''} code:\n\n${args.code}` },
  ];
}
1.4 Task Support (taskSupport on @Tool)
Tasks enable long-running, asynchronous operations inside any @Tool. Unlike standard tool calls that must return within seconds, a task-enabled tool returns a taskId immediately and continues executing in the background , streaming progress, accepting human input mid-flight, and supporting cooperative cancellation.
Enable tasks by adding taskSupport to the @Tool decorator:


import { Tool, z, ExecutionContext } from 'nitrostack'; 

@Tool({ 
name: 'heavy_audit', description: 'Performs a complex, long-running system audit',
 inputSchema: z.object({ level: z.enum(['shallow', 'deep']) }),
 taskSupport: 'optional', // 'forbidden' | 'optional' | 'required'
 }) 

async audit(args: { level: string }, ctx: ExecutionContext) { const items = await this.getItems();

 for (let i = 0; i < items.length; i++) {
 ctx.task?.throwIfCancelled(); // cooperative cancel ctx.task?.updateProgress(`Auditing ${i + 1} of ${items.length}...`); // progress await this.processItem(items[i]); 
}

 return { audited: items.length, status: 'complete' }; 
}

taskSupport values:
Value
Behaviour
'forbidden'
(Default) Tool cannot be called as a task. Task requests return an error.
'optional'
Tool works both synchronously and as a task. ctx.task may be undefined , code must handle both paths.
'required'
Tool must be called as a task. Synchronous calls return an error.

ctx.task API:
Method / Property
Description
ctx.task.updateProgress(msg)
Send a status message to the client while working.
ctx.task.requestInput(prompt)
Pause the task and request human input. Sets status to input_required.
ctx.task.throwIfCancelled()
Throws TaskCancelledError if the client cancelled. Call inside loops.
ctx.task.isCancelled
Boolean. true if cancellation was requested. Use for manual cleanup before throwing.

Reporting progress:

@Tool({ name: 'import_data', taskSupport: 'required' })
async importData(args: any, ctx: ExecutionContext) {
  ctx.task?.updateProgress('Connecting to database...');
  // ... work ...
  ctx.task?.updateProgress('Scanning records...');
  // ... work ...
  ctx.task?.updateProgress('Processing batch 1 of 10...');
  return { imported: 100 };
}

Requesting human input:


// Pauses execution and sets status → input_required ctx.task.requestInput('Conflict detected. Overwrite existing records? (yes / no)');

Supporting cancellation:

for (const item of items) {
  // Option A , throws TaskCancelledError automatically
  ctx.task?.throwIfCancelled();

  // Option B , manual cleanup before throwing
  if (ctx.task?.isCancelled) {
    await this.cleanup();
    ctx.task.throwIfCancelled();
  }

  await this.process(item);
}


Client protocol , three-step flow:
Step 1 , Initiate: add task: { ttl: 300000 } to the tools/call request. Server returns taskId and pollInterval immediately.





// Client → Server
{ "method": "tools/call", "params": { "name": "heavy_audit", "arguments": { "level": "deep" }, "task": { "ttl": 300000 } } }

// Server → Client (immediate)
{ "task": { "taskId": "f47ac10b-...", "status": "working", "pollInterval": 2000 } }

Step 2 , Monitor: poll tasks/get with the taskId.


{ "method": "tasks/get", "params": { "taskId": "f47ac10b-..." } }

// Response
{ "taskId": "f47ac10b-...", "status": "working", "statusMessage": "Auditing 4 of 10...", "lastUpdatedAt": "2024-01-01T12:00:05Z" }


Step 3 , Retrieve: call tasks/result to block until terminal state (completed, failed, or cancelled).

{ "method": "tasks/result", "params": { "taskId": "f47ac10b-..." } }



Complete example , Batch Quality Audit:


import { Tool, z, ExecutionContext, Injectable } from '@nitrostack/core';
import { AuditService } from './audit.service.js';

@Injectable({ deps: [AuditService] })
export class AuditTools {
  constructor(private readonly auditService: AuditService) {}

  @Tool({
    name: 'run_batch_audit',
    description: 'Audits a batch of resource records for compliance.',
    taskSupport: 'optional',
    inputSchema: z.object({
      batchId:    z.string(),
      checkDepth: z.enum(['shallow', 'deep']).default('shallow'),
    }),
  })
  async runAudit(args: any, ctx: ExecutionContext) {
    const records = await this.auditService.getBatch(args.batchId);
    const results = [];

    ctx.logger.info(`Starting audit for batch ${args.batchId}`);

    for (let i = 0; i < records.length; i++) {
      ctx.task?.throwIfCancelled();
      ctx.task?.updateProgress(`Auditing record ${i + 1} of ${records.length}...`);
      results.push(await this.auditService.checkRecord(records[i], args.checkDepth));
    }

    return {
      batchId:         args.batchId,
      totalAudited:    records.length,
      complianceScore: this.calculateScore(results),
    };
  }

  private calculateScore(results: any[]): number { return 95; }
}
```

**Features:**
- Immediate `taskId` response , no client timeouts
- `updateProgress()` for real-time status streaming
- `requestInput()` for human-in-the-loop workflows
- Cooperative cancellation via `throwIfCancelled()` / `isCancelled`
- Auto-cleanup after TTL expiry (default 5 minutes)

---

Then the next subsection becomes:

**1.5 Widget Decorator (`@Widget`)** ← renumber from 1.4 to 1.5, content unchanged

---

### Location 5 , Module System 2.1, controllers bullet

**Find:**
```
controllers: Classes with @Tool, @Resource, @Prompt decorators
```
**Change to:**
```
controllers: Classes with @Tool, @Resource, @Prompt decorators; tools with taskSupport run as async MCP Tasks
```

---

### Location 6 , CLI Code Generators

**Find:**
```
nitrostack-cli generate tool search --module users
```
**Add the line immediately after:**
```
nitrostack-cli generate task audit --module jobs    # generates a task-enabled @Tool




1.4 Widget Decorator (@Widget)
Links a tool to a React widget for rich UI rendering.

@Tool({ name: 'search_flights', ... })
@Widget('flight-results')  // Links to /flight-results page in widgets app
async searchFlights(input: SearchInput, ctx: ExecutionContext) {
  // Results will be rendered using the widget
  return await this.flightService.search(input);
}


2. Module System
NitroStack uses a hierarchical module system for organizing code.
2.1 Module Decorator (@Module)
import { Module, Injectable } from 'nitrostack';

@Injectable()
class FlightService {
  async search(criteria: SearchCriteria) { /* ... */ }
}

@Module({
  name: 'flights',
  description: 'Flight booking module',
  controllers: [FlightTools, FlightResources],
  providers: [FlightService],
  imports: [DatabaseModule],
  exports: [FlightService],
})
export class FlightsModule {}

Module Metadata:

name: Module identifier
description: Module description
controllers: Classes with @Tool, @Resource, @Prompt decorators
providers: Injectable services
imports: Other modules to import
exports: Services to make available to other modules
2.2 Application Bootstrap (@McpApp)
import { McpApp, McpApplicationFactory, Module, ConfigModule } from 'nitrostack';

@McpApp({
  module: AppModule,
  server: {
    name: 'my-mcp-server',
    version: '1.0.0',
  },
  logging: {
    level: 'info',
  },
  transport: {
    type: 'dual',  // 'stdio' | 'http' | 'dual'
  },
})
@Module({
  name: 'app',
  imports: [
    ConfigModule.forRoot({ envFilePath: '.env' }),
    FlightsModule,
  ],
})
export class AppModule {}

// Bootstrap
const app = await McpApplicationFactory.create(AppModule);
await app.start();


3. Authentication System
NitroStack provides three authentication modules out of the box.
3.1 JWT Module
Simple token-based authentication.

import { JWTModule, UseGuards } from 'nitrostack';
import { JWTGuard } from 'nitrostack/guards';

// Configuration
JWTModule.forRoot({
  secretEnvVar: 'JWT_SECRET',
  expiresIn: '24h',
  issuer: 'my-mcp-server',
  audience: 'mcp-clients',
});

// Usage
@Tool({ name: 'protected_tool', ... })
@UseGuards(JWTGuard)
async protectedTool(input: unknown, ctx: ExecutionContext) {
  // ctx.auth contains decoded JWT payload
  const userId = ctx.auth?.subject;
  // ...
}
3.2 OAuth 2.1 Module
Full OAuth 2.1 implementation with PKCE support.

import { OAuthModule } from 'nitrostack';

@Module({
  imports: [
    OAuthModule.forRoot({
      resourceUri: process.env.RESOURCE_URI!,
      authorizationServers: [process.env.AUTH_SERVER_URL!],
      scopesSupported: ['mcp:read', 'mcp:write', 'tools:execute'],
      tokenIntrospectionEndpoint: process.env.INTROSPECTION_ENDPOINT,
      tokenIntrospectionClientId: process.env.INTROSPECTION_CLIENT_ID,
      tokenIntrospectionClientSecret: process.env.INTROSPECTION_CLIENT_SECRET,
    }),
  ],
})
export class AppModule {}

OAuth 2.1 Compliance:

RFC 9728 - Protected Resource Metadata
RFC 8414 - Authorization Server Metadata
RFC 7591 - Dynamic Client Registration
RFC 8707 - Resource Indicators (Token Audience Binding)
RFC 7636 - PKCE
RFC 7662 - Token Introspection

Discovery Endpoints:

/.well-known/oauth-authorization-server
/.well-known/oauth-protected-resource
3.3 API Key Module
Service-to-service authentication.

import { ApiKeyModule } from 'nitrostack';

ApiKeyModule.forRoot({
  keysEnvPrefix: 'API_KEY',  // Reads API_KEY, API_KEY_1, API_KEY_2, etc.
  headerName: 'x-api-key',
  hashed: false,  // Set true if storing hashed keys
  customValidation: async (key) => {
    // Custom validation logic
    return true;
  },
});

// Usage
@Tool({ name: 'service_tool', ... })
@UseGuards(ApiKeyGuard)
async serviceTool(input: unknown, ctx: ExecutionContext) {
  // Protected by API key
}

API Key Features:

Environment variable support (single or numbered)
SHA-256 hashed key storage
Custom validation functions
Key generation utility: ApiKeyModule.generateKey('sk')


4. Request Pipeline
NitroStack implements a middleware pipeline similar to NestJS.

Request → Middleware → Guards → Pipes → Interceptors → Handler → Interceptors → Response
4.1 Guards
Authorization checks before handler execution.

import { Guard, UseGuards, ExecutionContext, Injectable } from 'nitrostack';

@Injectable()
export class AdminGuard implements Guard {
  canActivate(context: ExecutionContext): boolean | Promise<boolean> {
    return context.auth?.roles?.includes('admin') ?? false;
  }
}

@Tool({ name: 'admin_tool', ... })
@UseGuards(AdminGuard)
async adminTool(input: unknown, ctx: ExecutionContext) { }
4.2 Pipes
Input transformation and validation.

import { Pipe, UsePipes, PipeInterface, ArgumentMetadata } from 'nitrostack';

@Pipe()
export class ValidationPipe implements PipeInterface {
  transform(value: unknown, metadata: ArgumentMetadata) {
    // Validate and transform input
    if (!isValid(value)) {
      throw new ValidationError('Invalid input');
    }
    return value;
  }
}

@Tool({ name: 'create_user', ... })
@UsePipes(ValidationPipe)
async createUser(input: unknown, ctx: ExecutionContext) { }
4.3 Interceptors
Pre and post-execution hooks.

import { Interceptor, UseInterceptors, InterceptorInterface, ExecutionContext } from 'nitrostack';

@Interceptor()
export class TransformInterceptor implements InterceptorInterface {
  async intercept(context: ExecutionContext, next: () => Promise<unknown>) {
    const start = Date.now();
    const result = await next();
    const duration = Date.now() - start;
    
    return {
      success: true,
      data: result,
      executionTime: `${duration}ms`,
    };
  }
}

@Tool({ name: 'get_data', ... })
@UseInterceptors(TransformInterceptor)
async getData(input: unknown, ctx: ExecutionContext) { }
4.4 Exception Filters
Error handling and transformation.

import { ExceptionFilter, UseFilters, ExceptionFilterInterface } from 'nitrostack';

@ExceptionFilter()
export class CustomErrorFilter implements ExceptionFilterInterface {
  catch(error: Error, context: ExecutionContext) {
    return {
      error: true,
      code: 'CUSTOM_ERROR',
      message: error.message,
    };
  }
}

@Tool({ name: 'risky_tool', ... })
@UseFilters(CustomErrorFilter)
async riskyTool(input: unknown, ctx: ExecutionContext) { }
4.5 Middleware
Global request processing.

import { Middleware, UseMiddleware, MiddlewareInterface } from 'nitrostack';

@Middleware()
export class LoggingMiddleware implements MiddlewareInterface {
  async use(context: ExecutionContext, next: () => Promise<unknown>) {
    context.logger.info(`Request: ${context.requestId}`);
    const result = await next();
    context.logger.info(`Response: ${context.requestId}`);
    return result;
  }
}


5. Performance Decorators
5.1 Caching (@Cache)
import { Cache, clearCache } from 'nitrostack';

@Tool({ name: 'get_products', ... })
@Cache({
  ttl: 300,  // 5 minutes
  key: (input) => `products:${(input as {category: string}).category}`,
})
async getProducts(input: { category: string }, ctx: ExecutionContext) {
  return await this.database.query('SELECT * FROM products WHERE category = ?', [input.category]);
}

// Clear cache programmatically
await clearCache('products:electronics');
await clearCache();  // Clear all

Cache Features:

Configurable TTL
Custom key generators
Pluggable storage backends
In-memory storage default
5.2 Rate Limiting (@RateLimit)
import { RateLimit, resetRateLimit } from 'nitrostack';

@Tool({ name: 'send_email', ... })
@RateLimit({
  requests: 10,
  window: '1m',  // 10 requests per minute
  key: (ctx) => ctx.auth?.subject || 'anonymous',
  message: 'Email rate limit exceeded',
})
async sendEmail(input: unknown, ctx: ExecutionContext) {
  // Rate limited to 10 emails per minute per user
}

// Reset rate limit for a user
await resetRateLimit('send_email:user123');

Rate Limit Time Windows:

s - seconds (e.g., 30s)
m - minutes (e.g., 5m)
h - hours (e.g., 1h)
d - days (e.g., 1d)


6. Dependency Injection
NitroStack includes a built-in DI container.
6.1 Injectable Services
import { Injectable, Inject, DIContainer } from 'nitrostack';

@Injectable()
export class DatabaseService {
  constructor(@Inject('DATABASE_URL') private url: string) {}
  
  async query(sql: string) { /* ... */ }
}

// Explicit deps for ESM compatibility
@Injectable({ deps: [DatabaseService, LoggerService] })
export class UserService {
  constructor(
    private db: DatabaseService,
    private logger: LoggerService,
  ) {}
}
6.2 Container API
const container = DIContainer.getInstance();

// Register
container.register(UserService);
container.registerValue('DATABASE_URL', process.env.DATABASE_URL);

// Resolve
const userService = container.resolve<UserService>(UserService);


7. Health Checks
Built-in health monitoring system.

import { HealthCheck, HealthCheckInterface, HealthCheckResult } from 'nitrostack';

@HealthCheck({
  name: 'database',
  description: 'Database connectivity check',
  interval: 30,  // Check every 30 seconds
})
export class DatabaseHealthCheck implements HealthCheckInterface {
  constructor(private db: DatabaseService) {}
  
  async check(): Promise<HealthCheckResult> {
    try {
      await this.db.ping();
      return { status: 'up', message: 'Database is healthy' };
    } catch (error) {
      return {
        status: 'down',
        message: 'Database connection failed',
        details: error.message,
      };
    }
  }
}

Health Status Values:

up - Service is healthy
down - Service is unhealthy
degraded - Service is partially working

Auto-registered Resource: health://checks returns all health check statuses.


8. Event System
Asynchronous event-driven communication.

import { OnEvent, emitEvent, EventEmitter } from 'nitrostack';

export class OrderTools {
  @Tool({ name: 'create_order', ... })
  async createOrder(input: unknown, ctx: ExecutionContext) {
    const order = await this.saveOrder(input);
    
    // Emit event
    emitEvent('order.created', order);
    
    return order;
  }
}

export class NotificationService {
  @OnEvent('order.created')
  async onOrderCreated(order: unknown) {
    await this.sendConfirmationEmail(order);
  }
  
  @OnEvent('order.shipped')
  async onOrderShipped(order: unknown) {
    await this.sendShippingNotification(order);
  }
}


9. Configuration Module
Environment-based configuration management.

import { ConfigModule, ConfigService } from 'nitrostack';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: '.env',
      ignoreEnvFile: false,
      defaults: {
        PORT: '3000',
        LOG_LEVEL: 'info',
      },
      validate: (config) => {
        if (!config.DATABASE_URL) {
          throw new Error('DATABASE_URL is required');
        }
        return true;
      },
    }),
  ],
})
export class AppModule {}

// Usage in services
@Injectable({ deps: [ConfigService] })
export class DatabaseService {
  constructor(private config: ConfigService) {
    const url = this.config.getOrThrow<string>('DATABASE_URL');
    const timeout = this.config.get<number>('DB_TIMEOUT', 5000);
  }
}


10. Transport Layer
NitroStack supports multiple transport protocols.
10.1 STDIO Transport (Default)
Standard input/output for direct MCP connections (Claude Desktop, MCP Inspector).

// Automatically used in development
await app.start();  // Uses STDIO by default
10.2 HTTP Transport
HTTP/SSE for web clients and concurrent connections.

@McpApp({
  module: AppModule,
  transport: {
    type: 'http',
    http: {
      port: 3001,
      host: '0.0.0.0',
      basePath: '/mcp',
    },
  },
})
10.3 Dual Transport
Combined STDIO + HTTP for maximum compatibility.

@McpApp({
  module: AppModule,
  transport: {
    type: 'dual',  // Auto-enabled when OAuth is configured
  },
})

Dual Mode Benefits:

STDIO for direct MCP connections
HTTP for web clients and OAuth flows
Discovery endpoints for OAuth metadata


CLI Package (@nitrostack/cli)
Commands
Command
Description
nitrostack-cli init <name>
Create new project from template
nitrostack-cli dev
Start development server with hot reload
nitrostack-cli build
Build for production
nitrostack-cli start
Start production server
nitrostack-cli generate <type> <name>
Generate boilerplate code
nitrostack-cli upgrade
Upgrade nitrostack packages
nitrostack-cli install
Install dependencies (root + widgets)

Code Generators
# Generate components
nitrostack-cli generate module users
nitrostack-cli generate tool search --module users
nitrostack-cli generate guard admin
nitrostack-cli generate middleware logging
nitrostack-cli generate interceptor transform
nitrostack-cli generate pipe validation
nitrostack-cli generate filter error
nitrostack-cli generate service user --module users
nitrostack-cli generate health database

# Generate TypeScript types from tools
nitrostack-cli generate types --output src/types/tools.ts
Templates
Template
Description
typescript-starter
Basic starter with widgets and example tools
typescript-oauth
OAuth 2.1 integration with Duffel flights API
typescript-pizzaz
Widget showcase with PizzaZ delivery example



Widgets Package (@nitrostack/widgets)
React SDK for building interactive tool UIs.
Core Hooks
import { 
  useWidgetSDK,
  useToolData,
  useTheme,
  useMaxHeight,
  useDisplayMode,
  withToolData,
} from '@nitrostack/widgets';

function FlightResultsWidget() {
  // Full SDK access
  const { 
    callTool, 
    requestFullscreen, 
    getTheme,
    setState,
    getState,
  } = useWidgetSDK();
  
  // Tool data from parent
  const { data, isReady } = useToolData<FlightResult[]>();
  
  // Theme detection
  const theme = useTheme();
  const isDark = theme === 'dark';
  
  // Display constraints
  const maxHeight = useMaxHeight();
  const displayMode = useDisplayMode();  // 'inline' | 'fullscreen' | 'pip'
  
  if (!isReady) return <Loading />;
  
  return (
    <div style={{ maxHeight }}>
      {data.map(flight => (
        <FlightCard 
          key={flight.id} 
          flight={flight}
          onBook={() => callTool('book_flight', { flightId: flight.id })}
        />
      ))}
    </div>
  );
}

export default withToolData(FlightResultsWidget);
Widget SDK Methods
Method
Description
callTool(name, input)
Call another tool from the widget
requestFullscreen()
Request fullscreen display
requestInline()
Request inline display
requestPip()
Request picture-in-picture display
requestClose()
Request widget close
openExternal(url)
Open URL in browser
sendFollowUpMessage(msg)
Send message to chat
setState(state)
Persist widget state
getState()
Retrieve persisted state
getToolInput()
Get tool input parameters
getToolOutput()
Get tool output data
getTheme()
Get current theme
isDarkMode()
Check if dark mode

Layout Component
import { WidgetLayout } from '@nitrostack/widgets';

function MyWidget() {
  return (
    <WidgetLayout>
      {/* Widget content with proper styling */}
    </WidgetLayout>
  );
}


Testing Utilities
import { 
  TestingModule,
  createMockContext,
  MockLogger,
  createMockFn,
  flushPromises,
} from 'nitrostack/testing';

describe('UserService', () => {
  let testModule: CompiledTestingModule;
  let userService: UserService;
  
  beforeEach(() => {
    testModule = TestingModule.create()
      .addProvider(UserService)
      .addMock(DatabaseService, {
        query: createMockFn().mockResolvedValue([]),
      })
      .compile();
    
    userService = testModule.get(UserService);
  });
  
  afterEach(() => {
    testModule.cleanup();
  });
  
  it('should create user', async () => {
    const ctx = createMockContext({
      auth: { subject: 'user123' },
    });
    
    const result = await userService.createUser({ name: 'John' }, ctx);
    
    expect(result).toBeDefined();
    expect((ctx.logger as MockLogger).hasLog('info', 'User created')).toBe(true);
  });
});


Error Handling
Built-in error types for common scenarios:

import { 
  ToolExecutionError,
  ValidationError,
  ResourceNotFoundError,
  AuthenticationError,
  AuthorizationError,
  TaskCancelledError,
} from 'nitrostack';

// Tool errors
throw new ToolExecutionError('calculate', new Error('Division by zero'));

// Validation errors
throw new ValidationError('email', 'Invalid email format');

// Resource errors
throw new ResourceNotFoundError('db://users/123');

// Auth errors
throw new AuthenticationError('Invalid token');
throw new AuthorizationError('Insufficient permissions');
throw new TaskCancelledError();


Production Deployment
Build Process
# Build TypeScript
nitrostack-cli build

# Build with widgets
npm run build  # Runs tsc + next build for widgets
Environment Variables
Variable
Description
NODE_ENV
development or production
PORT
HTTP server port (default: 3000)
HOST
HTTP server host (default: localhost)
LOG_LEVEL
Logging level (debug/info/warn/error)
JWT_SECRET
JWT signing secret
RESOURCE_URI
OAuth resource URI
AUTH_SERVER_URL
OAuth authorization server

Start Production Server
NODE_ENV=production node dist/index.js


Integration Points
With Studio
Studio connects to NitroStack servers via STDIO, spawning the MCP server as a subprocess:

User selects project path
Studio validates project structure
Studio spawns MCP server process
MCP client connects via STDIO
Widget server started for UI rendering
With Claude Desktop
Add to Claude Desktop configuration:

{
  "mcpServers": {
    "my-server": {
      "command": "node",
      "args": ["/path/to/project/dist/index.js"]
    }
  }
}
With OpenAI ChatGPT
Widgets are compatible with OpenAI's widget system:

useWidgetSDK provides OpenAI-compatible API
Event types match OpenAI specification
Theme/display mode detection works with ChatGPT


Summary
NitroStack provides a comprehensive framework for building production-ready MCP servers with:

Declarative Architecture: Decorator-based programming model
Enterprise Security: JWT, OAuth 2.1, and API Key authentication
Performance: Built-in caching and rate limiting
Reliability: Health checks and structured error handling
Developer Experience: Hot reload, CLI generators, visual Studio
Rich UI: Widget system for interactive tool responses
Testing: Mock utilities and testing module builder
Flexibility: Multiple transport protocols (STDIO, HTTP, Dual)
Async Tasks: MCP Tasks for long-running, cancellable operations with progress reporting and human-in-the-loop support



NitroStack: Build powerful MCP servers with enterprise patterns and developer ergonomics.


