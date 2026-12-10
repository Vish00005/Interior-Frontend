# Top Interiors India – Frontend UI

A responsive **React + Vite + Tailwind CSS** frontend UI for **Top Interiors India**, connecting interior designers, architects, and verified vendors/suppliers across India.

> **Important Note (UI-Only / No Backend):**
> This project is a **pure frontend UI implementation** with **no backend or REST API integration**. All vendor/designer listings, categories, states/cities, and testimonials are loaded from local static data (`src/data.js`), and authentication/profile updates are simulated client-side using `localStorage` (`src/auth.jsx`).

---

## Demo Login Credentials

Use the following credentials on `/login` to access the Account & Vendor Dashboard:

| Field                      | Value                            |
| -------------------------- | -------------------------------- |
| **Email**                  | `vishal.j.khim@gmail.com`        |
| **Mobile** _(alternative)_ | `9099089554` or `+91 9099089554` |
| **Password**               | `12345678`                       |

---

## Live Demo :- https://interior-frontend-inky.vercel.app

---

## Installation & Running Locally

### Prerequisites

- **Node.js** `>= 18.x`
- **npm** `>= 9.x`

### Steps

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (http://localhost:5173)
npm run dev

# 3. Create a production build (outputs to /dist)
npm run build

# 4. Preview the production build locally
npm run preview
```

---

## Tech Stack

- **Framework:** React 18 (`react`, `react-dom`)
- **Build Tool:** Vite 5 (`vite`, `@vitejs/plugin-react`)
- **Routing:** React Router v6 (`react-router-dom`)
- **Styling:** Tailwind CSS v3 (`tailwindcss`, `postcss`, `autoprefixer`)

---

## Application Routes

### Public & Auth Routes

| Route             | Page      | Description                                                                                |
| ----------------- | --------- | ------------------------------------------------------------------------------------------ |
| `/`               | `Home`    | Hero search bar, popular locations, category marquee, testimonials, and quick links        |
| `/vendors`        | `Listing` | Filterable & paginated vendor directory (responsive grid on desktop, list cards on mobile) |
| `/architects`     | `Listing` | Filterable & paginated architects/designers directory                                      |
| `/open-inquiries` | Redirect  | Redirects to `/my-account/tenders`                                                         |
| `/login`          | `Login`   | Split-screen login page                                                                    |
| `/sign-up`        | `SignUp`  | Split-screen account registration UI                                                       |

### Dashboard Routes (Protected by `AuthProvider`)

| Route                               | Page                   | Description                                                                    |
| ----------------------------------- | ---------------------- | ------------------------------------------------------------------------------ |
| `/my-account`                       | Redirect               | Redirects to `/my-account/profile`                                             |
| `/my-account/profile`               | `Profile`              | User profile details, state/city selection, inline email & mobile edit         |
| `/my-account/rfq`                   | `GetQuotation`         | Get Quotation (RFQ): `Request quotes`, `Active quotes`, and `History` tabs     |
| `/my-account/dashboard`             | `Dashboard`            | Vendor dashboard overview / empty listing prompt                               |
| `/my-account/manage-listing`        | `ManageListing`        | Empty state + `Company` / `Individual` vendor listing creation form            |
| `/my-account/tenders`               | `Tenders`              | Open Inquiries / Quotations (`Open Quotations` & `My Applied Quotations` tabs) |
| `/my-account/inquiries`             | `Inquiries`            | Direct inquiries table with search and custom `All Statuses` dropdown          |
| `/my-account/upgrade-membership`    | `UpgradeMembership`    | `Current` & `Upgrade` tabs with Free, Professional, and Premium plans          |
| `/my-account/reviews`               | `Reviews`              | `RECEIVED REVIEWS` and `SENT REVIEWS` tabs                                     |
| `/my-account/favorites`             | `Favorites`            | Saved/bookmarked listings with state/city/category filters                     |
| `/my-account/referrals`             | `Referrals`            | Referral code (`TIIDDLQJ`), shareable link, and referral stats                 |
| `/my-account/magazine/subscription` | `MagazineSubscription` | Active TII Magazine subscription status                                        |
| `/my-account/magazine/subscribe`    | `MagazineSubscribe`    | Yearly, Single Issue, and Sample PDF magazine options                          |
| `/my-account/magazine/history`      | `MagazineHistory`      | Magazine payment history                                                       |
| `/my-account/support-tickets`       | `SupportTickets`       | Raise Ticket form and support tickets history                                  |

---

## File Navigation & Project Structure

```text
.
├── index.html                  # HTML entry point & Google Font (Outfit)
├── package.json                # Dependencies & npm scripts
├── tailwind.config.js          # Tailwind theme colors & Outfit font config
├── postcss.config.js           # PostCSS plugins (tailwindcss, autoprefixer)
├── vite.config.js              # Vite configuration
└── src/
    ├── main.jsx                # React root mount with BrowserRouter
    ├── App.jsx                 # Route definitions & AuthProvider wrapper
    ├── auth.jsx                # Client-side auth context & localStorage persistence
    ├── data.js                 # Mock states/cities, categories, locations, testimonials & listings
    ├── index.css               # Tailwind directives, base rem scaling & marquee keyframes
    ├── assets/
    │   └── logo.png            # Brand logo
    ├── components/
    │   ├── Auth.jsx            # Shared split-screen auth layout & form inputs
    │   ├── DashboardLayout.jsx # Dashboard shell with desktop sidebar & active nav highlighting
    │   ├── Fields.jsx          # State / City / Category searchable comboboxes
    │   ├── Footer.jsx          # Site footer
    │   ├── Header.jsx          # Responsive navbar, search bar & mobile hamburger drawer
    │   ├── Icon.jsx            # Centralized SVG icon registry
    │   └── ui/                 # Reusable Tailwind UI primitives
    │       ├── index.js        # Barrel exports for UI primitives
    │       ├── Box.jsx         # Box (card/panel/soft/bar) & Container (main/wide)
    │       ├── Button.jsx      # Reusable Button / Link component with variants & sizes
    │       ├── Badge.jsx       # Badge & Banner (info/warn/blue) components
    │       ├── EmptyState.jsx  # Reusable empty-state card
    │       ├── FormControls.jsx# FormField, InputControl, SelectControl, TextareaControl, UploadBox, SearchInput
    │       └── Tabs.jsx        # Reusable underline, caps, and pill tabs
    └── pages/
        ├── Home.jsx
        ├── Listing.jsx
        ├── Login.jsx
        ├── SignUp.jsx
        ├── Profile.jsx
        ├── Dashboard.jsx
        ├── ManageListing.jsx
        ├── GetQuotation.jsx
        ├── Tenders.jsx
        ├── Inquiries.jsx
        ├── UpgradeMembership.jsx
        ├── Reviews.jsx
        ├── Favorites.jsx
        ├── Referrals.jsx
        ├── MagazineSubscription.jsx
        ├── MagazineSubscribe.jsx
        ├── MagazineHistory.jsx
        └── SupportTickets.jsx
```
