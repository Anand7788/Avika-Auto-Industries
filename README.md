# Avika Auto Industries

> *"A Complete House Of Mechanical Tools & Dies"*

Full-stack web application for **Avika Auto Industries** (est. 2023, Gurugram, India) — showcasing precision engineering capabilities, industrial tooling services, product galleries, manufacturing facilities, official certifications, and a customer enquiry backend.

---

## Features

- **Animated Hero Carousel** — Full-screen industrial showcase with smooth Framer Motion transitions and quick navigation.
- **About & Company Pillars** — Overview of precision engineering solutions across *Who We Are*, *What We Do*, and *How We Work*.
- **Certifications & Registrations** — Direct access to ISO 9001:2015, MSME / Udyam Registration, and Business Registration PDFs.
- **Services Showcase** — Highlights core offerings:
  - Jig and Fixture
  - Die & Moulds
  - Fabrication Works
  - Gauge VMC Work
- **Products & Manufacturing Facilities** — Responsive image cards with animated multi-image carousels for jigs, fixtures, magnetic fixtures, and workshop machinery.
- **Industries Served** — Dedicated section covering Automotive, Manufacturing, and Engineering sectors.
- **Contact & Enquiry System** — Express REST API (`POST /api/contact`) that validates and stores customer enquiries in `server/enquiries.json`, with a frontend fallback to demo mode when the backend is offline.
- **Floating WhatsApp Quick Chat** — One-click WhatsApp integration for direct client enquiries.

---

## Tech Stack

### Frontend (`client/`)
- **React 19** & **Vite 7**
- **Material UI (MUI v7)** & **Emotion**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion**
- **React Router DOM v7**

### Backend (`server/`)
- **Node.js** & **Express v5**
- **CORS** & **dotenv**
- **File-based JSON storage** (`enquiries.json`)
- **Nodemon** (development)

### Deployment
- **Netlify** (`netlify.toml` configured to build `client/` into `dist/` with SPA routing)

---

## Project Structure

```text
Avika-Auto-Industries/
├── client/                     # React + Vite frontend
│   ├── public/
│   │   ├── Products/           # Product & fixture photos
│   │   ├── Services_Images/    # Service category imagery
│   │   ├── certificates/       # ISO, Udyam & registration PDFs
│   │   └── machine image/      # Manufacturing facility photos
│   ├── src/
│   │   ├── assets/             # Hero & team media assets
│   │   ├── components/         # Navbar, Hero, About, Certifications, Services,
│   │   │                       # Products, ManufaturingFacilities, Industries,
│   │   │                       # Contact, Footer, WhatsAppButton, SectionHeader
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── theme.js            # Custom MUI theme configuration
│   ├── index.html
│   └── package.json
├── server/                     # Express API backend
│   ├── controllers/
│   │   └── contactController.js
│   ├── enquiries.json          # Persisted contact form submissions
│   ├── index.js
│   └── package.json
└── netlify.toml                # Netlify build & redirect configuration
```

---

## Getting Started

### Prerequisites
- **Node.js** (v18+ recommended)
- **npm**

### 1. Clone the Repository

```bash
git clone https://github.com/Anand7788/Avika-Auto-Industries.git
cd Avika-Auto-Industries
```

### 2. Setup & Run the Backend (`server/`)

```bash
cd server
npm install
```

Start the server in development mode (with Nodemon) or production mode:

```bash
# Development
npm run dev

# Production
npm start
```

The API server runs by default on `http://localhost:5000`.

### 3. Setup & Run the Frontend (`client/`)

Open a new terminal from the project root:

```bash
cd client
npm install
npm run dev
```

The Vite dev server will start and print the local URL (typically `http://localhost:5173`).

---

## Environment Variables

### Frontend (`client/.env`)
| Variable | Description | Default |
| --- | --- | --- |
| `VITE_API_URL` | Contact form API endpoint URL | `http://localhost:5000/api/contact` |

### Backend (`server/.env`)
| Variable | Description | Default |
| --- | --- | --- |
| `PORT` | Port for the Express server | `5000` |

---

## Available Scripts

### `client/`
| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Build production bundle to `client/dist` |
| `npm run lint` | Run ESLint across the client codebase |
| `npm run preview` | Preview the production build locally |

### `server/`
| Command | Description |
| --- | --- |
| `npm run dev` | Start Express server with Nodemon |
| `npm start` | Start Express server with Node |

---

## API Reference

### `GET /`
Health check endpoint returning `Avika AutoIndustries API is running`.

### `POST /api/contact`
Submits a customer enquiry and appends it to `server/enquiries.json`.

**Request Body (`application/json`):**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+91 9876543210",
  "message": "Interested in custom jig and fixture manufacturing."
}
```
> **Required fields:** `name`, `email`, `message`

**Responses:**
- `201 Created` — `{ "message": "Enquiry submitted successfully", "data": { ... } }`
- `400 Bad Request` — Missing required fields
- `500 Internal Server Error` — Server error

---

## Deployment (Netlify)

The repository includes a root `netlify.toml` for deploying the frontend:
- **Base directory:** `client`
- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **SPA fallback:** Redirects `/*` to `/index.html` (`200`)

Set `VITE_API_URL` in your Netlify environment variables if connecting to a hosted backend.

---

## Contact & Business Info

- **Plant Office:** Plot No. 57, Street No. 2, Basai Industrial Area, Near DS Industry, Gurugram, Haryana, India
- **Business Hours:** Monday – Saturday, 9:00 am – 8:00 pm (Closed Sunday)
- **Email:** avikaautoindustries@gmail.com
- **Phone:** +91 9650415243 / +91 9718558836
