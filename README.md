# 🛡️ Auth & Role-Based Access Control (RBAC) Portal

A lightweight, secure, and production-grade authentication simulator designed with a "Soft, Boxed, and Minimalist" visual aesthetic to showcase enterprise-level security implementation and Role-Based Access Control (RBAC) in modern web applications.

---

## 🎯 Key Engineering Features

### 🔒 Server-Side Security (Middleware & Session Cookies)
*   **Edge-Ready Middleware Protection:** Every request to protected dashboard layouts is intercepted at the edge via Next.js `middleware.ts`. Authenticated tokens are decoded and validated on the fly.
*   **HttpOnly Session Cookies:** User credentials and sessions are persisted via highly secure, `httpOnly` cookies, shielding the application from Cross-Site Scripting (XSS) token theft.

### 🛡️ Cyber Defense (Anti-Brute Force Protection Lockout & 403 Forbidden Shield)
*   **Dynamic Lockout Circuit Breaker:** Protects login endpoints from brute-force attempts by keeping track of consecutive failed logins. Exceeding 3 failed logins triggers a client-side and server-side lockout mechanism for 30 seconds.
*   **403 Forbidden Shield:** Implements robust authorization boundaries. Standard users (`USER` role) attempting to access administrative sections (`ADMIN` role) are instantly redirected to a secure, styled `403 Forbidden` page with clean fallback navigation.

### ⚡ Network Layer (Dynamic Latency Simulation & TLS 1.3 Metrics Panel)
*   **Real-Time Latency Tracking:** Simulates real-world network fluctuations. Every API response and server-side transition calculates its dynamic request-response delta to display live latency metrics in a sleek system console.
*   **TLS 1.3 & Server Status Monitoring:** A custom, low-impact status bar in the UI displays real-time telemetry indicating network protocols, active connections, and environment statistics.

---

## 🏛️ Architecture & Data Flow

Below is the minimalist data flow demonstrating user verification, middleware gating, and role-based interface rendering:

```
                            [ Client Browser ]
                                    │
                       (Fetch / API request + Cookies)
                                    │
                                    ▼
                          [ Next.js Middleware ] ── Check auth_token
                                    │
                    ┌───────────────┴───────────────┐
                    │                               │
             [ Token Missing ]              [ Token Validated ]
                    │                               │
                    ▼                               ▼
            Redirect to /login             Verify User Role
                                                    │
                                    ┌───────────────┴───────────────┐
                                    │                               │
                             [ Role = USER ]                [ Role = ADMIN ]
                                    │                               │
                    ┌───────────────┴───────────────┐               │
                    │                               │               │
             Access Dashboard               Access /admin-settings  │
             - Profile Edit                 - View System Logs      │
             - 2FA Toggle                   - Edit Firewall Rules   │
             - Admin Gate (Blocked)         - Full Console Access   ◄┘
                    │
                    ▼
           Redirects to /unauthorized (403)
```

---

## 🎨 Tech Stack & UI Principles

### Core Stack
*   **Next.js 15+ (App Router):** Leverages server actions, file-system routing, and strict layout boundary management.
*   **TypeScript:** Type-safe development with strict interface definitions ensuring robust data integrity.
*   **Tailwind CSS:** Dynamic layout structures with clean utility class structures.

### UI & UX Aesthetics (Soft, Boxed, and Simple)
*   **Curated HSL Slate Palette:** Features a soft white and light slate background (`bg-slate-50`) paired with a dynamic sky blue accent brand system.
*   **Containerized (Boxed) UI Layouts:** Follows a strict grid structure using rounded containers (`rounded-xl`), delicate borders (`border-slate-200`), and lightweight shadows (`shadow-sm`) to provide a structured dashboard feel.
*   **Interactive Micro-animations:** Fluid interactive elements, scale transitions, loading spinners, toggles, and animated toast messages that enhance feedback loops without cluttering the screen.

---

## 🚀 Getting Started

Follow these steps to spin up the simulator locally on your machine.

### Prerequisites
*   Node.js 18.x or higher
*   npm 9.x or higher

### Installation

1.  **Clone the Repository:**
    ```bash
    git clone https://github.com/GulnurSan/auth-role-demo.git
    cd auth-role-demo
    ```

2.  **Install Dependencies:**
    ```bash
    npm install
    ```

3.  **Run Development Server:**
    ```bash
    npm run dev
    ```

4.  **Access the Application:**
    Open [http://localhost:3000](http://localhost:3000) on your browser to view the interactive portal.

### Test Credentials
To simulate role-based authorization rules, log in with the following accounts:

*   **Administrator User:**
    *   **Email:** `admin@example.com`
    *   **Password:** `password123`
    *   **Access:** Full access to Dashboard & System Settings.
*   **Standard User:**
    *   **Email:** `user@example.com`
    *   **Password:** `password123`
    *   **Access:** Access to Dashboard only (gated from System Settings).
