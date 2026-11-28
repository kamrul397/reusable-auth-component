# Reusable Authentication UI Component

A production-grade, highly reusable, accessible, and responsive Authentication UI component built with **Next.js 16**, **React 19**, **TypeScript**, and **Tailwind CSS**.

Designed using **Atomic Component Design** principles and clean inversion-of-control patterns to be easily integrated into any web application or dashboard.

---

## 🚀 Features

- **Field Support**:
  - Dual-mode identifier: supports both **Email** and **Username** input.
  - **Password** input with a built-in **Show / Hide password toggle** (SVG eye icons).
  - **"Remember me"** accessible checkbox.
  - **"Forgot password?"** action trigger / configurable link.
  - **"Sign up / Register"** link with configurable action or URL.
- **Frontend Validation**:
  - Required field checks.
  - Email format validation (RFC-compliant regex).
  - Username format validation (3–20 alphanumeric chars).
  - Password minimum length validation (configurable).
  - Real-time error clearing: field errors clear automatically as the user types.
- **UI & State Machine**:
  - **Loading State**: Displays animated spinner and custom loading text (`Authenticating...`).
  - **Disabled Button**: Prevents accidental duplicate submissions during active requests.
  - **Success State**: Displays dismissible green success banner.
  - **Failed State**: Displays dismissible red error alert with error details.
- **Atomic Reusability**:
  - Independent primitives: `Input`, `Button`, `Checkbox`, `Alert`.
  - Configurable titles, labels, placeholders, branding logos, and callbacks.
  - Fully responsive across **Mobile**, **Tablet**, and **Desktop**.

---

## 📂 Project Architecture

```text
reusable-auth-component/
├── app/
│   ├── globals.css              # Global styles & Tailwind configuration
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Server page wrapping the interactive demo
├── components/
│   ├── LoginForm.tsx            # Main reusable compound component
│   ├── LoginDemo.tsx            # Interactive showcase & simulated API
│   └── ui/                      # Atomic UI building blocks
│       ├── Alert.tsx            # Dismissible notification banners (success/error)
│       ├── Button.tsx           # Multi-variant button with loading spinner
│       ├── Checkbox.tsx         # Accessible checkbox with custom styling
│       └── Input.tsx            # Labeled input with eye toggle & error state
├── utils/
│   └── validation.ts            # Decoupled validation rules & Zod schema
└── package.json
```

---

## 🛠️ Component API (`LoginFormProps`)

The `<LoginForm />` component accepts props to adapt to any brand or workflow:

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `title` | `string` | `"Welcome back"` | Main heading of the login card |
| `subtitle` | `string` | `"Enter your credentials..."` | Explanatory subtext |
| `logo` | `React.ReactNode` | `undefined` | Optional brand/company logo above the heading |
| `identifierLabel` | `string` | `"Email or Username"` | Label for email/username input |
| `identifierPlaceholder` | `string` | `"name@company.com or username"` | Placeholder text |
| `passwordLabel` | `string` | `"Password"` | Label for password field |
| `passwordPlaceholder` | `string` | `"••••••••"` | Password placeholder |
| `rememberMeLabel` | `string` | `"Remember me"` | Text next to the checkbox |
| `submitButtonText` | `string` | `"Sign in"` | Primary button label |
| `forgotPasswordText` | `string` | `"Forgot password?"` | Text for password recovery |
| `onForgotPassword` | `() => void` | `undefined` | Callback invoked on click |
| `forgotPasswordHref` | `string` | `"#"` | URL if using direct link navigation |
| `registerText` | `string` | `"Don't have an account?"` | Text before register link |
| `registerLinkText` | `string` | `"Create an account"` | Clickable register link text |
| `onRegister` | `() => void` | `undefined` | Callback invoked on click |
| `registerHref` | `string` | `"#"` | URL if using direct link navigation |
| `allowUsername` | `boolean` | `true` | Allows usernames in identifier field |
| `minPasswordLength` | `number` | `6` | Minimum password length rule |
| `onSubmit` | `(data) => Promise<...>` | **Required** | Async or sync submission handler |

---

## 🧪 Interactive Test Scenarios

The included demo (`page.tsx`) provides live scenarios for evaluation:

1. **Success State**:
   - Enter any valid email (e.g. `user@example.com`) and password $\ge 6$ characters (e.g. `password123`).
   - Click **Sign in** $\rightarrow$ Button enters loading state for 1.2s, then shows the green success banner.
2. **Failed State**:
   - Enter an email containing `error` (e.g. `error@example.com`) or password `wrongpassword`.
   - Click **Sign in** $\rightarrow$ Shows the red error banner with failure feedback.
3. **Frontend Validation**:
   - Leave fields empty or enter an invalid email format (e.g. `invalid-email`).
   - Click **Sign in** $\rightarrow$ Displays field-level error messages beneath inputs.
4. **Show / Hide Password**:
   - Click the eye icon on the right side of the password field to toggle plain text visibility.
5. **Configuration Modes**:
   - Use the buttons at the top to toggle between **Default Configuration** and **Custom Themed & Configured (Developer Portal)**.

---

## 💻 Getting Started Locally

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Open in browser
# Visit http://localhost:3000
```

To run a production build and lint check:
```bash
npm run build
npm run lint
```

---

## 🌐 Deploying to Vercel

### Method 1: Deploy via GitHub (Recommended)

1. Push your repository to GitHub:
   ```bash
   git add .
   git commit -m "docs: add comprehensive README"
   git push -u origin main
   ```
2. Go to [Vercel](https://vercel.com) and log in.
3. Click **"Add New..."** $\rightarrow$ **"Project"**.
4. Import your **`reusable-auth-component`** repository from GitHub.
5. Keep the default settings:
   - **Framework Preset**: Next.js
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
6. Click **Deploy**. Vercel will build and provide a live URL (e.g. `https://reusable-auth-component.vercel.app`).

### Method 2: Deploy using Vercel CLI

```bash
# 1. Install Vercel CLI globally (if not already installed)
npm install -g vercel

# 2. Deploy directly from your project directory
vercel
```
Follow the terminal prompts (choose default settings), and your deployment URL will be generated immediately.
