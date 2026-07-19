# 🚀 FundUp - Modern Crowdfunding Platform

FundUp is an interactive, secure, and feature-rich crowdfunding platform designed to let creators raise money for projects, causes, and products by collecting contributions from supporters. Supporters browse campaigns, contribute platform credits, and creators withdraw their raised funds in dollars once approved by the platform.

---

## 🔗 Credentials & Links

* **Admin Username**: `admin@fundup.com`
* **Admin Password**: `AdminSecurePassword123!`
* **Client-Side Live Site**: `https://fundup-client.vercel.app/`
* **Server-Side Live Site**: `https://fundup-server.vercel.app/`
* **Client GitHub Repository**: `https://github.com/Rayhan/FundUpClient`
* **Server GitHub Repository**: `https://github.com/Rayhan/FundUpServer`

---

## ✨ Features (10 Key Bullet Points)

1. **Role-Based Access Control (RBAC)**: Distinct layouts, dashboards, and restricted APIs tailored for Supporters, Creators, and Admins.
2. **Initial Registration Credits**: New Supporters automatically receive `50 credits` and Creators receive `20 credits` upon registration.
3. **Mongoose Campaign Schemas**: Full CRUD operations for Creators to add, update, and manage campaigns under category filters.
4. **Supporter Credit Purchases**: Complete Stripe Checkout integration mapping selected pricing packages to digital wallet credits.
5. **Interactive Contribution Flow**: Supporters can instantly pledge credits to campaigns with full verification of sufficient funds.
6. **Creator Withdrawal Channel**: Enforces business logic where Creators withdraw `$1` for every `20 credits` raised (minimum 200 credits).
7. **Automated Internal Notifications**: Real-time notifications pop-up when contributions are approved/rejected or campaigns are verified.
8. **Suspicious Campaign Reports**: Supporter flag systems enabling reports of fraudulent campaigns directly to the Admin dashboard.
9. **Dashboard Analytics & Statistics**: Visual summaries for totals of campaigns, funds raised, withdrawals processed, and system users.
10. **Pagination & Query Search**: Efficient database pagination for Supporter contributions lists and server-side aggregation filters.

---

## 🛠️ Technology Stack

* **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS, Hero UI, Framer Motion
* **Backend**: Node.js, Express, TypeScript, Mongoose, MongoDB
* **Authentication**: JWT & Better Auth Integration
* **Payment Gateway**: Stripe API Integration

---

## ⚙️ Environment Variables (`.env`)

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/fundup?retryWrites=true&w=majority
STRIPE_SECRET_KEY=sk_test_...
```

---

## 🚀 Installation & Local Run

1. Clone the repository:
   ```bash
   git clone https://github.com/Rayhan/FundUpServer.git
   cd FundUpServer
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Build & Run the project in development:
   ```bash
   npm run dev
   ```
