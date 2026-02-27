NitroCloud Feature Specification
Version: 1.0
Last Updated: January 14, 2026
Purpose: Product feature reference for internal teams


Table of Contents
Product Overview
Core Features
Feature Deep Dive
Platform Architecture
Technical Specifications


1. Product Overview
NitroCloud is a serverless MCP hosting platform that enables developers to deploy and host their NitroStack projects (MCP servers) and NitroChat clients with automatic scaling, custom domains, and HTTPS.
Value Proposition
For
Value
Individual Developers
One-click deployment of MCP servers
Startups
Scale-to-zero infrastructure, pay-per-use
Teams
Collaborative workspace with role-based access
Enterprise
Custom domains, monitoring, compliance

Platform Components
Component
Technology
Hosting
Frontend
Next.js 14
GCP Cloud Run
Backend
NestJS
GCP Cloud Run
Infra Engine
NestJS
GCP Cloud Run
User Workloads
Docker/Knative
AWS EKS
Database
MongoDB Atlas
GCP
Analytics
ClickHouse Cloud
GCP
Gateway
Pingora (Rust)
AWS EKS



2. Core Features
Feature Matrix
Category
Feature
Status
Description
Authentication
Email/Password
✅ Live
Standard signup/login


GitHub OAuth
✅ Live
Login with GitHub


Password Reset
✅ Live
OTP-based reset flow


JWT Tokens
✅ Live
Access/refresh tokens


Session Management
✅ Live
Multi-device sessions
Organizations
Create/Manage
✅ Live
Workspace management


Team Members
✅ Live
Invite and manage users


Role-Based Access
✅ Live
Owner, Admin, Member, Viewer


Invitations
✅ Live
Email invitations with tokens
Projects
Create Project
✅ Live
MCP server projects


Environment Variables
✅ Live
Secure env config


GitHub Integration
✅ Live
Import from GitHub


Project Settings
✅ Live
Runtime, region config
Deployments
Manual Deploy
✅ Live
Upload code package


GitHub Deploy
✅ Live
Deploy from repo


Deployment History
✅ Live
Track all deployments


Rollback
✅ Live
Revert to previous


Build Logs
✅ Live
Real-time build logs
Domains
Subdomain
✅ Live
*.nitrocloud.ai


Custom Domains
✅ Live
Bring your own domain


Auto SSL
✅ Live
Let's Encrypt certs


DNS Configuration
✅ Live
CNAME/A record setup
Monitoring
Resource Metrics
✅ Live
CPU, Memory, Network


Application Logs
✅ Live
Real-time log streaming


Health Checks
✅ Live
Service health status


Request Analytics
✅ Live
Traffic patterns
Billing
Plans
✅ Live
Free, Pro, Pro+ tiers


Stripe Integration
✅ Live
Payment processing


Usage Tracking
✅ Live
Request/credit metering


Invoices
✅ Live
Auto-generated invoices
NitroChat
Configuration
✅ Live
Theme, branding


Instance Management
✅ Live
Deploy chat clients


Custom Themes
✅ Live
Visual customization



3. Feature Deep Dive
3.1 Authentication System
Email/Password Authentication
Standard authentication flow with security best practices:

Feature
Description
Signup
Email, password, first/last name
Login
Email/password with rate limiting
Password Rules
Min 8 chars, mixed case, special chars
Token System
Access (15min) + Refresh (7 days)
Logout
Invalidates current session

GitHub OAuth
Social login integration:

Flow:
1. User clicks "Login with GitHub"
2. Redirect to GitHub OAuth consent
3. GitHub redirects back with code
4. Backend exchanges code for token
5. Fetch GitHub user profile
6. Create/link account
7. Issue JWT tokens
Password Reset Flow
OTP-based secure password reset:

Step
Description
1. Request Reset
User enters email
2. Send OTP
6-digit code via email (15 min expiry)
3. Verify OTP
User enters code
4. Set New Password
User creates new password
5. Confirmation
Success notification

Session Management
Multi-device session tracking:

Feature
Description
Track Sessions
Device, IP, user agent, timestamp
Active Sessions
View all logged-in devices
Revoke Session
Logout from specific device
Revoke All
Logout from all devices



3.2 Organization Management
Organization Structure
Organization
├── Owner (creator, full access)
├── Settings
│   ├── Name, Description
│   ├── Slug (URL identifier)
│   └── Billing Email
├── Members
│   ├── Admins
│   ├── Members
│   └── Viewers
├── Projects
│   ├── Project 1
│   ├── Project 2
│   └── ...
└── Domains
    ├── Domain 1
    └── Domain 2
Role-Based Access Control (RBAC)
Role
Organization
Projects
Members
Billing
Owner
Full
Full
Full
Full
Admin
Edit
Full
Add/Remove
View
Member
View
Create/Edit
View
None
Viewer
View
View
View
None

Team Invitations
Feature
Description
Send Invite
By email address
Set Role
Assign role on invite
Token Link
Unique invitation URL
Expiry
7 days default
Accept/Reject
User action required
Resend
Re-send expired invite
Cancel
Revoke pending invite



3.3 Project Management
Project Configuration
interface Project {
  id: string;
  name: string;
  slug: string;
  description?: string;
  organization: Organization;
  
  // Configuration
  config: {
    runtime: 'node18' | 'node20';
    region: 'us-central1' | 'us-east-1' | 'eu-west-1';
    instances: { min: 0; max: 10 };
    memory: '256Mi' | '512Mi' | '1Gi' | '2Gi';
    timeout: number; // seconds
  };
  
  // Secrets
  environmentVariables: {
    key: string;
    value: string; // encrypted
    isSecret: boolean;
  }[];
  
  // Integration
  github?: {
    repositoryId: string;
    repositoryName: string;
    branch: string;
    autoDeploy: boolean;
  };
  
  // Status
  status: 'development' | 'staging' | 'production';
  activeDeployment?: Deployment;
  serviceUrl?: string;
}
Environment Variables
Feature
Description
Add Variable
Key-value pair
Secret Flag
Mask sensitive values
Encryption
AES-256 at rest
Build Injection
Available during build
Runtime Injection
Available in container
Update
Requires redeploy
Delete
Remove variable

GitHub Integration
Feature
Description
Connect Account
OAuth to link GitHub
List Repos
Show accessible repos
Import Project
Create from repository
Branch Selection
Choose deploy branch
Auto-Deploy
Deploy on push (optional)
Webhooks
GitHub push notifications



3.4 Deployment System
Deployment Lifecycle
┌─────────┐    ┌──────────┐    ┌───────────┐    ┌──────┐
│ Pending │───▶│ Building │───▶│ Deploying │───▶│ Live │
└─────────┘    └──────────┘    └───────────┘    └──────┘
     │              │               │
     │              ▼               ▼
     │         ┌────────┐      ┌────────┐
     └────────▶│ Failed │      │ Failed │
               └────────┘      └────────┘
Deployment Sources
Source
Description
Manual Upload
ZIP file upload
GitHub
Deploy from repository
CLI
nitrocloud deploy command
API
Programmatic deployment

Build Process
1. Receive Source Code
   └── Extract ZIP or Clone repo

2. Install Dependencies
   └── npm install --production

3. Build Project
   └── npm run build (if present)

4. Create Docker Image
   └── Multi-stage Dockerfile

5. Push to ECR
   └── Tag with deployment ID

6. Deploy to Knative
   └── Create/Update Service

7. Wait for Ready
   └── Health check loop

8. Update DNS
   └── Route traffic to new revision
Build Logs
Real-time build log streaming:

[2026-01-14 10:30:00] 🚀 Starting deployment...
[2026-01-14 10:30:01] 📦 Installing dependencies...
[2026-01-14 10:30:15] ✅ Dependencies installed
[2026-01-14 10:30:16] 🔨 Building project...
[2026-01-14 10:30:45] ✅ Build complete
[2026-01-14 10:30:46] 🐳 Creating container image...
[2026-01-14 10:31:20] ✅ Image pushed to registry
[2026-01-14 10:31:21] 🌐 Deploying to Kubernetes...
[2026-01-14 10:31:45] ✅ Service is live!
[2026-01-14 10:31:45] 🔗 URL: https://my-project.nitrocloud.ai
Rollback
Feature
Description
View History
See all deployments
Select Version
Choose target deployment
Instant Rollback
Traffic switches immediately
Keep Current
Old deployment preserved



3.5 Custom Domains
Domain Configuration
interface Domain {
  id: string;
  domain: string;           // myapp.example.com
  organization: Organization;
  project?: Project;
  
  // Status
  status: 'pending' | 'configuring' | 'active' | 'error';
  verificationStatus: 'unverified' | 'pending' | 'verified';
  sslStatus: 'none' | 'provisioning' | 'active' | 'error';
  
  // DNS Configuration
  dnsRecords: {
    type: 'CNAME' | 'A' | 'TXT';
    name: string;
    value: string;
  }[];
  
  // Certificate
  certificate?: {
    issuer: string;
    validFrom: Date;
    validTo: Date;
    autoRenew: boolean;
  };
}
Domain Setup Flow
1. Add Domain
   └── User enters custom domain

2. Verify Ownership
   └── Add TXT record to DNS

3. Configure DNS
   └── Point CNAME to nitrocloud.ai

4. SSL Provisioning
   └── Let's Encrypt certificate

5. Activate
   └── Traffic routed to project
SSL/TLS
Feature
Description
Auto SSL
Let's Encrypt certificates
Auto Renew
Renewed before expiry
Force HTTPS
HTTP → HTTPS redirect
TLS 1.3
Modern encryption
HSTS
Strict transport security



3.6 Monitoring & Observability
Resource Metrics (from ClickHouse)
Metric
Description
Granularity
CPU Usage
millicores consumed
30 seconds
Memory Usage
bytes in use
30 seconds
Network In
bytes received
30 seconds
Network Out
bytes sent
30 seconds
Pod Count
active replicas
30 seconds
Restart Count
container restarts
30 seconds

Application Logs
Feature
Description
Real-time Streaming
SSE-based log tail
Level Filtering
info, warn, error, debug
Search
Full-text search
Time Range
5m, 1h, 6h, 24h, 7d
Export
Download as JSON
Retention
30 days

Health Checks
Check
Description
Pod Ready
Container accepting traffic
Liveness
Process is running
Readiness
Service can handle requests
Startup
Initial boot completed

Dashboard Metrics
┌─────────────────────────────────────────────────────────────┐
│                    Project Dashboard                         │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  CPU Usage          Memory Usage        Requests/sec         │
│  ┌──────────┐       ┌──────────┐       ┌──────────┐         │
│  │    15%   │       │   128MB  │       │   45.2   │         │
│  │  ▁▂▃▄▅▆▇ │       │  ▅▆▇▆▅▄▃ │       │  ▃▄▅▆▇▆▅ │         │
│  └──────────┘       └──────────┘       └──────────┘         │
│                                                              │
│  Uptime: 99.9%      Pods: 2/2          Avg Latency: 45ms    │
│                                                              │
│  Recent Deployments                                          │
│  ├── v12 (Live) - 2h ago - Success                          │
│  ├── v11 - 1d ago - Success                                 │
│  └── v10 - 3d ago - Success                                 │
│                                                              │
└─────────────────────────────────────────────────────────────┘


3.7 Billing & Subscriptions
Subscription Plans
Plan
Price
Features
Free
$0/mo
3 members, 2 projects, 1K requests/day
Pro
$20/mo
10 members, 10 projects, 10K requests/day
Pro+
$99/mo
50 members, 50 projects, 100K requests/day
Enterprise
Custom
Unlimited, dedicated support, SLA

Plan Features Matrix
Feature
Free
Pro
Pro+
Enterprise
Max Members
3
10
50
Unlimited
Max Projects
2
10
50
Unlimited
Requests/Day
1,000
10,000
100,000
Unlimited
Custom Domains
0
3
10
Unlimited
Log Retention
1 day
7 days
30 days
90 days
Support
Community
Email
Priority
Dedicated
SLA
None
99.5%
99.9%
99.99%
Usage Billing
No
Yes
Yes
Custom

Stripe Integration
Feature
Description
Checkout
Hosted checkout sessions
Subscriptions
Recurring billing
Payment Methods
Card, ACH, wire
Invoices
Auto-generated
Webhooks
Payment events
Proration
Plan change credits

Usage Tracking
enum UsageType {
  NITRO_APP_REQUEST = 'nitro_app_request',
  NITRO_CHAT_REQUEST = 'nitro_chat_request',
}

interface UsageRecord {
  organization: Organization;
  project?: Project;
  usageType: UsageType;
  quantity: number;
  timestamp: Date;
  billingPeriod: string; // "2026-01"
}


3.8 NitroChat Configuration
Chat Client Features
Feature
Description
Theme Selection
Pre-built themes
Custom Colors
Brand color customization
Logo Upload
Custom logo
Title/Subtitle
Header text customization
Welcome Message
Initial greeting
Widget Embed
Embeddable chat widget

Theme Configuration
interface NitroChatConfig {
  project: Project;
  
  // Appearance
  theme: 'light' | 'dark' | 'system' | 'custom';
  primaryColor: string;      // hex
  backgroundColor: string;   // hex
  textColor: string;         // hex
  
  // Branding
  logoUrl?: string;
  title: string;
  subtitle?: string;
  welcomeMessage: string;
  
  // Features
  voiceEnabled: boolean;
  fileUploadEnabled: boolean;
  widgetsEnabled: boolean;
  
  // Embedding
  allowedOrigins: string[];
}


3.9 Gateway (Pingora)
Rate Limiting
Tier
Requests/Min
Requests/Hour
Requests/Day
Free
60
1,000
10,000
Pro
300
10,000
100,000
Pro+
1,000
50,000
500,000
Enterprise
Custom
Custom
Custom

Gateway Features
Feature
Description
Rate Limiting
Token bucket per project
Usage Tracking
Request counting to ClickHouse
API Key Validation
Cached in Redis
Response Caching
Hot path caching
Request Logging
Full request analytics



4. Platform Architecture
System Overview
┌─────────────────────────────────────────────────────────────────────────┐
│                         NitroCloud Platform                              │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌────────────────────────────────────────────────────────────────┐     │
│  │                    GCP Cloud Run (Frontend/Backend)             │     │
│  │  ┌─────────────┐    ┌─────────────┐    ┌─────────────────┐     │     │
│  │  │   Next.js   │    │   NestJS    │    │  Infra Engine   │     │     │
│  │  │  Frontend   │───▶│  Backend    │───▶│   (NestJS)      │     │     │
│  │  │  Port 3000  │    │  Port 3001  │    │   Port 3002     │     │     │
│  │  └─────────────┘    └─────────────┘    └─────────────────┘     │     │
│  └────────────────────────────────────────────────────────────────┘     │
│                                │                                         │
│  ┌────────────────────────────────────────────────────────────────┐     │
│  │                    GCP Data Services                            │     │
│  │  ┌─────────────┐    ┌─────────────┐    ┌─────────────────┐     │     │
│  │  │  MongoDB    │    │ ClickHouse  │    │  Redis/KeyDB    │     │     │
│  │  │   Atlas     │    │   Cloud     │    │   (Gateway)     │     │     │
│  │  └─────────────┘    └─────────────┘    └─────────────────┘     │     │
│  └────────────────────────────────────────────────────────────────┘     │
│                                │                                         │
│  ┌────────────────────────────────────────────────────────────────┐     │
│  │                    AWS EKS (User Workloads)                     │     │
│  │  ┌─────────────┐    ┌─────────────┐    ┌─────────────────┐     │     │
│  │  │  Pingora    │    │   Knative   │    │   User Pods     │     │     │
│  │  │  Gateway    │───▶│  Serving    │───▶│  (MCP Servers)  │     │     │
│  │  └─────────────┘    └─────────────┘    └─────────────────┘     │     │
│  │                                                                 │     │
│  │  ┌─────────────┐    ┌─────────────┐    ┌─────────────────┐     │     │
│  │  │ Prometheus  │    │ cert-manager│    │   Karpenter     │     │     │
│  │  │  Metrics    │    │  SSL Certs  │    │  Auto-scaling   │     │     │
│  │  └─────────────┘    └─────────────┘    └─────────────────┘     │     │
│  └────────────────────────────────────────────────────────────────┘     │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
AWS Services Used
Service
Purpose
EKS
Kubernetes cluster for user workloads
ECR
Container image registry
Route53
DNS management
ALB
Load balancing (Kourier)
CodeBuild
CI/CD for image building
ACM
Certificate management
NAT Gateway
Outbound internet access

GCP Services Used
Service
Purpose
Cloud Run
Frontend/Backend hosting
Cloud CDN
Edge caching
MongoDB Atlas
Primary database
ClickHouse Cloud
Analytics/logs



5. Technical Specifications
API Overview
Category
Endpoints
Auth Required
Authentication
10
Partial
Organizations
10
Yes
Projects
10
Yes
Deployments
10
Yes
Domains
8
Yes
Invitations
7
Partial
Billing
15+
Yes
GitHub
8
Yes
NitroChat
5
Yes
Total
~80+
-

Database Schemas
MongoDB Collections
Collection
Purpose
users
User accounts
organizations
Workspaces
projects
MCP projects
deployments
Deployment history
domains
Custom domains
invitations
Team invites
plans
Subscription plans
subscriptions
User subscriptions
payment_methods
Stripe payment methods
invoices
Billing invoices
usage_records
Usage tracking
sessions
User sessions
nitrochat_configs
Chat configurations
github_connections
GitHub OAuth tokens

ClickHouse Tables
Table
Purpose
Retention
pod_metrics_raw
Raw container metrics
7 days
pod_metrics
Aggregated metrics
30 days
logs
Application logs
30 days
request_logs
Gateway request logs
90 days

Security
Feature
Implementation
Authentication
JWT with RS256
Password Hashing
bcrypt (12 rounds)
Secrets Encryption
AES-256-GCM
TLS
TLS 1.3 everywhere
RBAC
Role-based guards
Rate Limiting
Token bucket
Input Validation
class-validator
SQL Injection
Parameterized queries
XSS
Content Security Policy

Performance
Metric
Target
API Response (p95)
< 200ms
Deployment Time
< 3 minutes
Scale-to-Zero
5 minutes idle
Cold Start
< 5 seconds
Log Latency
< 1 second
Metrics Refresh
30 seconds

Dependencies
Backend
Version
Purpose
NestJS
11.x
Framework
MongoDB
6.x
Database
Stripe
19.x
Payments
Passport
0.7.x
Auth
ClickHouse
1.x
Analytics
AWS SDK
3.x
Cloud services


Frontend
Version
Purpose
Next.js
14.x
Framework
React
18.x
UI library
TailwindCSS
3.x
Styling
Zustand
4.x
State
Stripe.js
Latest
Payment UI



Appendix A: API Endpoint Summary
Authentication (10)
POST /auth/signup - Register
POST /auth/login - Login
POST /auth/logout - Logout
POST /auth/refresh - Refresh token
GET /auth/me - Current user
POST /auth/cli-token - CLI token
POST /auth/request-password-reset - Request reset
POST /auth/verify-otp - Verify OTP
POST /auth/reset-password - Reset password
PATCH /auth/onboarding - Update onboarding
Organizations (10)
POST /organizations - Create
GET /organizations - List mine
GET /organizations/:id - Get by ID
GET /organizations/slug/:slug - Get by slug
PATCH /organizations/:id - Update
DELETE /organizations/:id - Delete
GET /organizations/:id/members - List members
POST /organizations/:id/members - Add member
DELETE /organizations/:id/members/:userId - Remove
PATCH /organizations/:id/members/:userId/role - Update role
Projects (10)
POST /projects - Create
GET /projects - List mine
GET /projects/organization/:orgId - List by org
GET /projects/:id - Get by ID
GET /projects/organization/:orgId/slug/:slug - By slug
PATCH /projects/:id - Update
DELETE /projects/:id - Delete
POST /projects/:id/env - Add env var
DELETE /projects/:id/env/:key - Remove env var
PATCH /projects/:id/config - Update config
Deployments (10)
POST /deployments - Create
GET /deployments/project/:id - List by project
GET /deployments/organization/:id - List by org
GET /deployments/project/:id/active - Active deployment
GET /deployments/:id - Get by ID
GET /deployments/:id/logs - Get logs
GET /deployments/:id/monitoring - Get metrics
PATCH /deployments/:id/status - Update status
POST /deployments/:id/cancel - Cancel
POST /deployments/project/:id/rollback/:deployId - Rollback



Document maintained by NitroCloud Engineering Team
For questions: engineering@nitrocloud.ai


