# Reusable Authentication Component

A fully responsive, accessible, and reusable authentication component built with **Next.js**, **React**, **TypeScript**, and **Tailwind CSS**.

🔗 **Live Demo:** [https://reusable-auth-component.vercel.app/](https://reusable-auth-component.vercel.app/)

---

## ✨ Key Features

- **Dual Identifier**: Validates both email format and alphanumeric usernames.
- **Password Input**: Built-in show/hide password toggle.
- **Interactive Controls**: "Remember me" checkbox, "Forgot password?", and registration links.
- **Frontend Validation**: Required field, email syntax, username format, and password length checks with real-time error clearing.
- **UI State Machine**: Loading state with spinner, disabled button during submission, and success/error alert banners.
- **Atomic Design**: Modular, reusable primitives (`Input`, `Button`, `Checkbox`, `Alert`).
- **Responsive**: Optimized across mobile, tablet, and desktop screens.

---

## 📁 Project Structure

```text
reusable-auth-component/
├── components/
│   ├── LoginForm.tsx            # Main configurable login form
│   ├── LoginDemo.tsx            # Interactive demo with mock authentication
│   └── ui/                      # Reusable UI primitives
│       ├── Alert.tsx            # Success / error feedback alerts
│       ├── Button.tsx           # Button with loading & disabled states
│       ├── Checkbox.tsx         # Accessible checkbox
│       └── Input.tsx            # Labeled input with eye toggle & error states
└── utils/
    └── validation.ts            # Decoupled validation logic
```

---

## ⚙️ Component Props (`LoginFormProps`)

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `onSubmit` | `(data) => Promise<...>` | **Required** | Async or sync submit handler |
| `title` | `string` | `"Welcome back"` | Form card title |
| `subtitle` | `string` | `"Enter your credentials..."` | Card description |
| `identifierLabel` | `string` | `"Email or Username"` | Input label |
| `passwordLabel` | `string` | `"Password"` | Password label |
| `rememberMeLabel` | `string` | `"Remember me"` | Checkbox label |
| `submitButtonText` | `string` | `"Sign in"` | Button text |
| `onForgotPassword` | `() => void` | `undefined` | Forgot password callback |
| `onRegister` | `() => void` | `undefined` | Registration callback |
| `minPasswordLength` | `number` | `6` | Minimum password length |

---

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run locally
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the application.
