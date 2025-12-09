# Localized & Filtered API Data Dashboard

A Next.js application that fetches and displays user data from a public API with internationalization support, client-side filtering, and pagination.

## Features

- 🌍 **Internationalization (i18n)**: Supports English (`/en/`) and French (`/fr/`) routes
- 🔍 **Client-side Filtering**: Real-time search by name or email (case-insensitive)
- 📄 **Pagination**: Display 5 users per page with navigation controls
- 📱 **Responsive Design**: Mobile-friendly layout that adapts to different screen sizes
- ⚡ **State Management**: Zustand store for efficient state handling
- 🎨 **Modern UI**: Clean, professional interface built with Tailwind CSS

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd "NEXT JS TASK"
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

1. Start the development server:
```bash
npm run dev
```

2. Open your browser and navigate to:
   - English: `http://localhost:3000/en`
   - French: `http://localhost:3000/fr`

The root path (`/`) will automatically redirect to `/en`.

## Building for Production

1. Build the application:
```bash
npm run build
```

2. Start the production server:
```bash
npm start
```

## Project Structure

```
├── app/
│   ├── [locale]/          # Dynamic locale routing
│   │   ├── layout.tsx     # Locale-specific layout
│   │   └── page.tsx       # Main dashboard page
│   ├── globals.css        # Global styles
│   └── layout.tsx         # Root layout
├── components/
│   ├── ErrorMessage.tsx   # Error state component
│   ├── LoadingSpinner.tsx # Loading state component
│   ├── Pagination.tsx     # Pagination controls
│   ├── SearchBar.tsx      # Search input component
│   └── UserTable.tsx      # User data table
├── lib/
│   ├── i18n.ts           # Internationalization configuration
│   └── store.ts          # Zustand state store
├── middleware.ts         # Next.js middleware for locale routing
└── package.json          # Project dependencies
```

## Technologies Used

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe development
- **Zustand**: Lightweight state management
- **Tailwind CSS**: Utility-first CSS framework
- **JSONPlaceholder API**: Mock REST API for user data

## API Endpoint

The application fetches user data from:
```
https://jsonplaceholder.typicode.com/users
```

## Development Notes

- The application uses Next.js middleware to handle locale routing
- Client-side filtering is debounced for better performance
- Pagination resets to page 1 when search query changes
- All static text is localized based on the current route locale

