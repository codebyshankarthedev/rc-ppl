# Red Chariots People

Red Chariots People is a responsive employee-management and HRMS application for **Red Chariots Event Management & Technologies**. It is designed for website, PWA, Android, and iOS use.

- Live GitHub Pages URL: https://codebyshankarthedev.github.io/rc-ppl/
- Repository: https://github.com/codebyshankarthedev/rc-ppl
- Application name: `Red Chariots People`
- Capacitor app ID: `com.redchariots.people`

> **Important:** The app supports Firebase Firestore for shared backend data. Firebase configuration is required for production use. Without configuration, the app falls back to browser `localStorage`. Anonymous Firebase Auth is used for the current prototype; real admin authentication and role-based authorization are still required before production.

## Contents

- [Project goals](#project-goals)
- [Current capabilities](#current-capabilities)
- [Technology stack](#technology-stack)
- [Quick start](#quick-start)
- [Project structure](#project-structure)
- [Application screens](#application-screens)
- [How to add an admin](#how-to-add-an-admin)
- [How to approve onboarding](#how-to-approve-onboarding)
- [How to add an employee](#how-to-add-an-employee)
- [Data storage](#data-storage)
- [PWA behavior](#pwa-behavior)
- [Android and iOS](#android-and-ios)
- [GitHub Pages deployment](#github-pages-deployment)
- [Build and quality commands](#build-and-quality-commands)
- [Configuration](#configuration)
- [Security and production requirements](#security-and-production-requirements)
- [Troubleshooting](#troubleshooting)
- [Roadmap](#roadmap)

## Project goals

- Provide a Zoho People-style HRMS interface for Red Chariots.
- Keep the UI usable on desktop, tablet, mobile, PWA, Android, and iOS.
- Start with no employee records.
- Require onboarding approval before employee details can be added.
- Keep the admin-selection step separate so the organization can choose the real administrator later.
- Use a clean component-based architecture.

## Current capabilities

### Implemented

- Responsive desktop and mobile layouts
- Mobile bottom navigation
- Collapsible desktop/mobile sidebar
- Empty initial employee directory
- Admin-approval gate for employee creation
- Onboarding approval screen
- Employee add form
- Employee search
- Employee status display
- Firebase Firestore synchronization
- Anonymous Firebase authentication for protected Firestore access
- Digital attendance dashboard with daily, 30-day, and 90-day views
- Check-in, check-out, late permission, early check-out, and apply-leave actions
- Camera capture for attendance records
- On-leave and not-checked-in employee lists
- Permission details and attendance photos
- Selectable dashboard color themes
- Mobile dashboard grid layout
- Birthday and work-anniversary display for all dashboard users
- Annual government holiday section
- General shift display: Monday–Friday 9:30 AM–6:00 PM, Saturday 9:30 AM–1:00 PM
- Date-picker opening from the full date field/label area
- Shared typography, spacing, wrapping, and container containment fixes
- Empty-state handling for attendance, leave, payroll, and module screens
- Local browser persistence
- PWA manifest and service worker
- Android and iOS Capacitor projects
- GitHub Pages deployment
- Clean component/data separation
- Strict TypeScript unused-code checks

### Screen modules

| Module | Purpose |
|---|---|
| Home | Welcome screen, quick actions, action list, team summary |
| People | Employee directory and add-employee workflow |
| Attendance | Attendance overview and records |
| Leave | Leave balances and leave requests |
| Timesheets | Project time and billable-hours workflow |
| Recruitment | Candidate and requisition workflow |
| Onboarding | Admin approval and onboarding steps |
| Offboarding | Exit, clearance, and interview workflow |
| Organization | Departments, locations, and reporting structure |
| Shifts | Shift policies, assignments, and rosters |
| HR Help Desk | HR tickets, SLA, and knowledge base |
| Documents | Employee files, templates, and signatures |
| Performance | Reviews, feedback, and appraisal cycles |
| OKRs | Objectives and key results |
| Compensation | Salary structures, benefits, and allowances |
| Learning | Courses, assignments, and assessments |
| Payroll | Payroll overview and employee payroll records |
| Expenses | Claims, receipts, and reimbursements |
| Engagement | Surveys and eNPS |
| Communication | Announcements, communities, and polls |
| Reports | HR analytics and report exports |
| Workflows | Automation and approval routing |
| Integrations | External application connections |
| Settings | Organization, roles, permissions, and security |

## Technology stack

| Area | Technology |
|---|---|
| UI | React 19 |
| Language | TypeScript 5 |
| Build tool | Vite 7 |
| Icons | Lucide React |
| Native wrapper | Capacitor 7 |
| Android | Capacitor Android project |
| iOS | Capacitor iOS project |
| PWA | Web App Manifest + service worker |
| Hosting | GitHub Pages |
| Backend | Firebase Authentication + Cloud Firestore |
| Offline fallback | Browser `localStorage` |

## Quick start

### Requirements

- Node.js 22 or newer
- npm
- Git
- For Android: Android Studio and Android SDK
- For iOS: macOS with Xcode and CocoaPods

### Install

```powershell
cd C:\Users\shank\Documents\projects\rc-ppl
npm ci
```

### Configure Firebase

Copy `.env.example` to `.env.local`:

```powershell
Copy-Item .env.example .env.local
```

Fill in the Firebase web configuration values:

```text
VITE_FIREBASE_API_KEY
VITE_FIREBASE_AUTH_DOMAIN
VITE_FIREBASE_PROJECT_ID
VITE_FIREBASE_STORAGE_BUCKET
VITE_FIREBASE_MESSAGING_SENDER_ID
VITE_FIREBASE_APP_ID
```

If these values are missing, the app continues to use browser `localStorage` for local development.

Enable **Anonymous** authentication in Firebase Authentication. The app uses anonymous Firebase Auth so Firestore rules can require authentication.

### Run locally

```powershell
npm run dev
```

Vite prints the local URL, normally `http://localhost:5173`.

### Build

```powershell
npm run build:github
```

The production output is written to `dist/`.

### Preview the production build

```powershell
npm run preview
```

## Project structure

```text
rc-ppl/
├── .github/
│   └── workflows/
│       └── deploy-pages.yml
├── android/                 # Capacitor Android project
├── ios/                     # Capacitor iOS project
├── public/
│   ├── icons/icon.svg       # PWA/app icon
│   ├── manifest.json        # PWA manifest
│   └── sw.js                # Service worker
├── src/
│   ├── components/          # UI screens and reusable components
│   ├── data/
│   │   ├── modules.ts       # Module definitions and empty seed values
│   │   └── navigation.ts    # Sidebar and mobile navigation
│   ├── App.tsx              # Application state and page routing
│   ├── main.tsx             # React entry point and service worker registration
│   ├── styles.css           # Responsive application styles
│   ├── types.ts             # Shared TypeScript types
│   └── vite-env.d.ts        # Vite type declarations
├── capacitor.config.ts      # Native app configuration
├── index.html
├── package.json
├── tsconfig.app.json
├── vite.config.ts           # GitHub Pages base path
└── README.md
```

## Application screens

### Home

The Home screen contains:

- Welcome message
- Check-in action
- Add-employee action
- Quick actions
- Pending action list
- Team summary
- Empty announcement area
- Empty birthday/anniversary area

The Home screen starts empty because no employee records are seeded.

### People

The People screen contains:

- Employee search
- Employee directory
- Add employee button
- Approval banner
- Empty-state message
- Organization chart, onboarding, and offboarding tabs

The Add employee button is disabled until onboarding approval is complete.

### Onboarding

The Onboarding screen contains:

- Approve onboarding button
- Approval status
- Four-stage onboarding flow
- Admin assignment status
- Onboarding approval status

### Attendance

The Attendance screen starts with zero values and an empty records table.

### Leave

The Leave screen starts with zero balances and no leave requests.

### Payroll

The Payroll screen starts with zero payroll values and no employee payroll rows.

### Other modules

Other modules display:

- Module description
- Zero-value metrics
- Module capabilities
- Quick actions
- Empty recent-record state

These modules are UI workflows. They are not connected to a backend yet.

## How to add an admin

### Current frontend-only behavior

The current app does **not** have a real admin-selection screen or authentication system.

The sidebar displays:

- Account: `Your account`
- Role: `Role pending`

The Onboarding screen displays:

- Admin assignment: `Pending`
- Onboarding approval: `Pending`

The current approval button is a frontend demonstration. It unlocks employee creation for the current browser, but it does not identify or authenticate a real administrator.

### Intended admin workflow

For a production system, add the following workflow:

1. Create a login/sign-up screen.
2. Add authentication using a secure identity provider.
3. Create a `users` table containing:
   - User ID
   - Name
   - Email
   - Role
   - Status
   - Organization ID
4. Create an `admin` role.
5. Assign the admin role to the selected user.
6. Store the role in the server session or signed token.
7. Check the role on every protected API request.
8. Show the admin name and role in the sidebar.
9. Allow only an admin to approve onboarding.

Example role model:

```text
User
├── Employee
├── HR Manager
├── Admin
└── Super Admin
```

Recommended permission names:

```text
people.read
people.create
people.update
onboarding.approve
admin.assign
payroll.manage
reports.export
```

Do not use only a browser-visible role check. The backend must enforce permissions.

## How to approve onboarding

### Current behavior

1. Open the app.
2. Select **Onboarding** from the sidebar.
3. Select **Approve onboarding**.
4. The approval state changes to `Approved`.
5. The state is saved to Firebase Firestore when configured, or browser `localStorage` when Firebase is unavailable.
6. The People screen enables **Add employee**.

The approval state key is:

```text
rc-onboarding-approved-v2
```

The value is stored as JSON boolean:

```json
true
```

### Current limitation

The approval button is not tied to a real admin account. Any user with access to the current frontend can approve onboarding. This is suitable only for a prototype.

### Production recommendation

- Require authenticated admin login.
- Create an onboarding approval request.
- Store the approving admin ID and timestamp.
- Record approval/rejection status in the database.
- Prevent duplicate or unauthorized approvals.
- Send a notification to the employee and HR.
- Add audit history.

## How to add an employee

### Current behavior

1. Open **Onboarding**.
2. Approve onboarding.
3. Open **People**.
4. Select **Add employee**.
5. Enter:
   - Full name
   - Role
   - Department
   - Email
   - Phone
   - Employee ID
6. Select **Add employee**.
7. The employee appears in the People directory.

The employee form is implemented in:

```text
src/components/EmployeeModal.tsx
```

The employee is added by `addEmployee()` in:

```text
src/App.tsx
```

### Employee fields

The current employee type is:

```typescript
type Employee = {
  id: number
  name: string
  role: string
  department: string
  email: string
  phone: string
  status: 'Active' | 'On Leave'
  joined: string
  avatar: string
}
```

The current form does not save `employeeId` into the employee type. It is currently a visual form field only. A production version should add `employeeId` to the shared type and persistence model.

### Employee ID

For a production system, use a server-generated ID such as:

```text
RC-0001
RC-0002
```

Do not generate a permanent employee ID only in the browser.

### Department options

The current form provides:

- Operations
- Creative
- Accounts
- Finance
- Sales

For production, load departments from the database so administrators can create and manage them.

## Data storage

### Firebase data collections

When Firebase is configured, the app uses these collections:

| Collection | Purpose |
|---|---|
| `employees` | Employee profiles |
| `leaveRequests` | Leave requests and approval status |
| `attendanceRecords` | Check-in, check-out, status, and photo |
| `permissions` | Late check-in and early check-out permission records |
| `settings/dashboard` | Onboarding approval and dashboard theme |

Firestore documents are synchronized in real time.

Employee profiles include:

- `dateOfBirth`
- `joiningDate`
- `employeeId`
- Name, role, department, email, phone, status, and avatar

The dashboard uses `dateOfBirth` and `joiningDate` to show birthday and work-anniversary events for every user.

### Browser fallback storage

When Firebase configuration is missing, the app uses browser `localStorage`.

| Key | Purpose |
|---|---|
| `rc-employees-v2` | Employee array |
| `rc-leaves-v2` | Leave request array |
| `rc-onboarding-approved-v2` | Onboarding approval boolean |

The application reads these keys at startup and writes changes whenever state changes.

### Storage limitations

- Data exists only in the current browser/profile.
- Data is not shared between devices.
- Clearing browser storage deletes all records.
- Private browsing may reject persistence.
- There is no backup or restore.
- There is no server-side audit.
- Multiple users cannot share the same employee database.
- A user can edit browser storage manually.

### Production database and authorization

Firebase Firestore is the current backend. For production, add real authentication and role-based rules. A separate database is not required unless the organization prefers another system.

Other supported database choices include:

- PostgreSQL
- Amazon Aurora PostgreSQL
- Amazon DynamoDB

Recommended tables:

```text
organizations
users
roles
user_roles
employees
departments
onboarding_requests
onboarding_approvals
leave_requests
attendance_records
payroll_records
documents
audit_logs
```

## PWA behavior

The PWA manifest is:

```text
public/manifest.json
```

The service worker is:

```text
public/sw.js
```

The service worker:

- Caches the app shell
- Supports offline loading for previously cached resources
- Updates cached responses from the network
- Removes older cache versions

The app uses:

```text
start_url: "./"
scope: "./"
```

This is required for GitHub Pages because the app is hosted below a repository path:

```text
/rc-ppl/
```

The service worker registration uses:

```typescript
`${import.meta.env.BASE_URL}sw.js`
```

This ensures the service worker is loaded from the correct GitHub Pages path.

## Android and iOS

### Capacitor configuration

```text
capacitor.config.ts
```

Configuration:

```text
appId: com.redchariots.people
appName: Red Chariots People
webDir: dist
```

### Sync web files to native projects

```powershell
npm run cap:sync
```

This runs the production build and copies `dist/` into Android and iOS.

### Open Android

```powershell
npm run cap:android
```

### Open iOS

```powershell
npm run cap:ios
```

The iOS project requires macOS and Xcode.

### Native app limitations

- The current native apps use Firebase when configured and localStorage as a fallback.
- Native data is not shared with GitHub Pages.
- Native app data is not synchronized with browser data.
- Authentication and server storage are required for shared employee data.

## GitHub Pages deployment

### Live URL

```text
https://codebyshankarthedev.github.io/rc-ppl/
```

### Repository branches

| Branch | Purpose |
|---|---|
| `main` | Application source |
| `gh-pages` | Built GitHub Pages files |

### Vite base path

`vite.config.ts` sets:

```typescript
base: '/rc-ppl/'
```

This makes asset URLs work at the repository-hosted GitHub Pages path.

### GitHub Pages source

GitHub Pages is configured to serve:

```text
gh-pages branch
/ directory
```

The `gh-pages` branch contains only the built `dist/` files plus `.nojekyll`.

### Manual deployment

1. Build:

   ```powershell
   npm run build:github
   ```

2. Copy `dist/` to a temporary Git repository.
3. Add `.nojekyll`.
4. Commit and push to `gh-pages`.

The repository also contains:

```text
.github/workflows/deploy-pages.yml
```

The workflow is intended for GitHub Pages deployment. If it is not active in the remote repository, GitHub Pages can continue to use the `gh-pages` branch.

### Update the live app

After source changes:

```powershell
npm run build
git add -A
git commit -m "Update Red Chariots People"
git push origin main
```

Then rebuild and update the `gh-pages` branch with the new `dist/` files.

## GoDaddy deployment

Yes, this application can be deployed to GoDaddy.

The app is a static Vite frontend, so it can run on GoDaddy shared hosting, cPanel, or a GoDaddy Linux hosting plan. A Node.js server is not required for the current frontend.

### Build for a GoDaddy domain root

```powershell
npm run build:godaddy
```

This creates a root-domain build in `dist/`. The asset URLs are generated for `/` instead of the GitHub Pages `/rc-ppl/` path.

### Create an upload ZIP

```powershell
npm run package:godaddy
```

This creates:

```text
dist-godaddy.zip
```

The ZIP contains only the files inside `dist/`, ready to upload to GoDaddy.

### Upload with GoDaddy cPanel

1. Sign in to GoDaddy.
2. Open **Web Hosting** and launch **cPanel**.
3. Open **File Manager**.
4. Open `public_html`.
5. Upload `dist-godaddy.zip`.
6. Extract the ZIP inside `public_html`.
7. Ensure `index.html`, `manifest.json`, `sw.js`, `assets/`, and `icons/` are directly inside `public_html`.
8. Remove the ZIP after extraction.
9. Open your domain in a browser.

Do not upload the project root or the `src/` folder. Upload only the contents of `dist/`.

### Upload to a subfolder

If the app is hosted at a URL such as:

```text
https://example.com/hrms/
```

build with:

```powershell
npx vite build --base=/hrms/
```

Then upload the `dist/` contents to the `public_html/hrms/` folder.

### GoDaddy domain and SSL

- Configure the domain or subdomain in GoDaddy.
- Point the domain to the hosting account.
- Enable the free SSL certificate.
- Use `https://` for the live app.
- If the domain is not yet connected, wait for DNS propagation.

### API and backend integration

The current app uses Firebase Firestore when configured. It falls back to browser `localStorage` when Firebase configuration is missing. It does not call a custom backend API yet.

After the developer provides the API details, add the API base URL and endpoint contract to the frontend. The API can be hosted:

- On GoDaddy hosting, if the plan supports a server-side runtime
- On another server or cloud provider
- On a separate API subdomain

The frontend can be deployed to GoDaddy while the API is hosted separately. The API must allow the frontend domain through CORS.

Do not place API secrets or database passwords in frontend code.

### Current GoDaddy limitations

- GoDaddy shared hosting is suitable for the current static frontend.
- A server-side Node.js API requires a GoDaddy plan that supports Node.js or a separate backend host.
- Browser `localStorage` data will not synchronize across users or devices.
- Authentication and role authorization require a real backend.
- Employee details must be loaded from the API before production use.

## Build and quality commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start Vite development server |
| `npm run build` | Build a GoDaddy root-domain production app |
| `npm run build:godaddy` | Build explicitly for a GoDaddy domain root |
| `npm run build:github` | Build for GitHub Pages `/rc-ppl/` path |
| `npm run package:godaddy` | Build and create `dist-godaddy.zip` |
| `npm run preview` | Preview production build |
| `npm run cap:sync` | Build and sync web files to Android/iOS |
| `npm run cap:android` | Sync and open Android Studio |
| `npm run cap:ios` | Sync and open Xcode |

TypeScript checks include:

```text
noUnusedLocals
noUnusedParameters
```

Run the build after every source change:

```powershell
npm run build
```

## Configuration

### GitHub Pages base path

Edit in `vite.config.ts`:

```typescript
base: '/rc-ppl/'
```

If the repository name changes, update this value.

### Application name

Update in:

- `package.json`
- `index.html`
- `public/manifest.json`
- `capacitor.config.ts`

### Capacitor app ID

Update in:

```text
capacitor.config.ts
```

The app ID should be globally unique, for example:

```text
com.redchariots.people
```

Changing the app ID after publishing requires a new app identity in app stores.

### PWA theme

Update in:

- `index.html`
- `public/manifest.json`

Current theme color:

```text
#e94b35
```

## Security and production requirements

The current frontend is a prototype and is not secure for production.

Before production use:

1. Add authentication.
2. Add server-side authorization.
3. Never rely on browser role checks.
4. Move employee data to a database.
5. Encrypt data in transit with HTTPS.
6. Encrypt sensitive data at rest.
7. Add audit logs.
8. Add rate limiting.
9. Validate all input on the server.
10. Add password/MFA policies.
11. Add session expiration.
12. Add role-based access control.
13. Add CSRF protection.
14. Add secure backup and restore.
15. Add privacy and data-retention controls.

Do not store passwords, access tokens, or secrets in `localStorage`.

## Troubleshooting

### The app is blank on GitHub Pages

- Confirm `vite.config.ts` has `base: '/rc-ppl/'`.
- Confirm the `gh-pages` branch contains `index.html`.
- Confirm asset paths begin with `/rc-ppl/`.
- Clear the browser cache.

### The PWA is not updating

- Unregister the old service worker in browser developer tools.
- Clear site data.
- Reload the page.
- Confirm the new `sw.js` is served from `/rc-ppl/sw.js`.

### Employee data disappeared

Browser storage may have been cleared. The current app has no server backup.

### Add employee is disabled

Open **Onboarding** and select **Approve onboarding**.

### Android or iOS has old UI

Run:

```powershell
npm run cap:sync
```

Then reopen the native project.

### Build fails with unused-code errors

The project enables `noUnusedLocals` and `noUnusedParameters`. Remove unused imports, variables, or parameters.

## Roadmap

### Phase 1: Authentication

- Login
- User registration
- Password reset
- MFA
- Admin role
- Session management

### Phase 2: Admin management

- Add admin
- Remove admin
- Assign roles
- Change permissions
- View audit logs

### Phase 3: Employee onboarding

- Employee submits details
- Admin reviews details
- Approve/reject onboarding
- Create employee profile
- Start onboarding tasks

### Phase 4: Shared database

- Server API
- PostgreSQL or DynamoDB
- Data synchronization
- Cross-device access
- Backup and restore

### Phase 5: Full HRMS

- Attendance
- Leave policies
- Timesheets
- Payroll
- Documents
- Performance
- OKRs
- Learning
- Reports
- Integrations

## Support

Repository:

```text
https://github.com/codebyshankarthedev/rc-ppl
```

Live application:

```text
https://codebyshankarthedev.github.io/rc-ppl/
```
