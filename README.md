# Get Me A Chai ☕

A full-stack crowdfunding / creator-support platform (inspired by "Buy Me a Coffee") built with **Next.js**, **NextAuth**, **Razorpay**, and **MongoDB**. Fans can support their favourite creators by sending them money with a personal message, and every creator gets their own public page with a live supporter leaderboard.

**🔗 Live Demo:** [https://get-me-a-chai-neon.vercel.app](https://get-me-a-chai-neon.vercel.app)

## Features

- **GitHub authentication** — sign in with GitHub via NextAuth; users are stored in MongoDB
- **Creator dashboard** — logged-in users set up their profile (name, username, profile & cover pictures) and their own Razorpay keys
- **Public creator pages** — every creator gets a page at `/username` where supporters can pay them
- **Razorpay payments** — supporters send a custom amount with a name and message; payments go through Razorpay checkout
- **Server-side payment verification** — every payment is verified with Razorpay's signature check before being marked complete
- **Supporter leaderboard** — each creator's page shows their top supporters and total amount raised
- **Responsive design** — works on desktop and mobile
- **Toast notifications** — clean feedback on payments and profile updates

## Tech Stack

- **Next.js** (App Router) — React framework with server components, server actions, and API routes
- **NextAuth** — authentication (GitHub provider)
- **Razorpay** — payment gateway
- **MongoDB + Mongoose** — database and models
- **Tailwind CSS** — styling
- **react-toastify** — notifications

## How It Works

1. A user **signs in with GitHub**; NextAuth stores/looks them up in the `users` collection.
2. In the **dashboard**, the creator saves their profile and their own **Razorpay Key ID + Secret**.
3. A supporter visits the creator's page (`/username`), enters an amount, name, and message, and clicks **Pay**.
4. A **server action** creates a Razorpay order (using that creator's keys) and records a pending payment.
5. Razorpay checkout opens; on success, Razorpay calls back to `/api/razorpay`.
6. The server **verifies the payment signature**, marks the payment as done, and redirects back to the creator's page.
7. The payment appears on the creator's **supporter leaderboard**.

## Project Structure

```
getmeachai/
├── app/
│   ├── layout.js               # root layout (wraps app in SessionProvider)
│   ├── page.js                 # landing page
│   ├── [username]/page.js      # public creator page (renders PaymentPage)
│   ├── dashboard/page.js       # creator dashboard
│   ├── login/page.js
│   └── api/
│       ├── auth/[...nextauth]/route.js   # NextAuth config
│       └── razorpay/route.js             # payment verification
├── components/
│   ├── Navbar.js
│   ├── PaymentPage.js
│   ├── Dashboard.js
│   └── SessionWrapper.js       # NextAuth SessionProvider wrapper
├── actions/
│   └── useraction.js           # server actions (initiate, fetchuser, fetchpayments, updateProfile)
├── models/
│   ├── user.js
│   └── payment.js
├── db/
│   └── dbconnect.js            # Mongoose connection
└── .env                        # environment variables (not committed)
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) installed
- A MongoDB database (local or [MongoDB Atlas](https://www.mongodb.com/atlas))
- A [GitHub OAuth App](https://github.com/settings/developers)
- A [Razorpay account](https://razorpay.com) (test mode is fine)

### Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/lohiyascode/getmeachai.git
   cd getmeachai
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root:
   ```
   MONGO_URI=your_mongodb_connection_string
   NEXTAUTH_SECRET=any_long_random_string
   NEXTAUTH_URL=http://localhost:3000
   NEXT_PUBLIC_URL=http://localhost:3000
   GITHUB_ID=your_github_oauth_client_id
   GITHUB_SECRET=your_github_oauth_client_secret
   ```

4. In your GitHub OAuth App, set the **Authorization callback URL** to:
   ```
   http://localhost:3000/api/auth/callback/github
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000).

### Razorpay setup

Each creator adds their own **test-mode** Razorpay Key ID and Secret in the dashboard. Get test keys from the Razorpay Dashboard (Test Mode → Settings → API Keys). Test with card `4111 1111 1111 1111`, any future expiry, any CVV.

## Deployment

This is a full-stack app, so deploy on **Vercel**:

1. Push the code to GitHub (with `.env` and `node_modules` gitignored).
2. Use **MongoDB Atlas** (allow network access from anywhere).
3. Import the repo on Vercel and add all environment variables — set `NEXTAUTH_URL` and `NEXT_PUBLIC_URL` to your Vercel URL.
4. Update the GitHub OAuth callback URL to `https://yourapp.vercel.app/api/auth/callback/github`.
5. Deploy.

## Known Limitations / Future Improvements

- **Razorpay secret is stored in plaintext** in the database — a production app would encrypt it at rest
- Add image uploads (instead of pasting image URLs)
- Add a browse/search page to discover creators
- Add fundraising goals with a progress bar
- Add more login providers (Google, email)

## Author

**Shreshth Lohiya**
[@lohiyascode](https://github.com/lohiyascode)

## Acknowledgements

Built as a full-stack practice project to learn NextAuth authentication, Razorpay payment integration, Next.js server actions, and MongoDB with Mongoose.
