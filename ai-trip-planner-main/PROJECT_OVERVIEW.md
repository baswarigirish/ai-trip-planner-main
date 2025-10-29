## AI Trip Planner — Project and Codebase Overview

### What this project is
AI Trip Planner is a client-side React application that generates personalized travel itineraries using Google’s Gemini Generative AI and enriches them with real-world place data from the Google Places API. Users enter destination, number of days, budget, and travel party. The app then produces a daily plan with places to visit and recommended hotels, and saves trips locally in the browser—no backend or authentication required.

### Tech stack at a glance
- **React 18 + Vite**: Fast SPA development and dev server. Routing is handled by `react-router-dom`.
- **Tailwind CSS + shadcn/ui primitives (Radix UI)**: Utility-first styling and accessible components for inputs, dialogs, popovers, and toasts.
- **Google Gemini via `@google/generative-ai`**: Generates structured itinerary JSON from a prompt assembled from user selections.
- **Google Places API (v1)**: Autocomplete, place details, and photos for destination context and visuals.
- **Local storage persistence**: Replaces a backend database. Trips are saved, listed, and read from `localStorage`.
- **Axios and Fetch**: HTTP for Places endpoints and utility calls.

### How the stack is used in the code
- **Routing and layout**: `src/main.jsx` defines routes for `/` (home), `/create-trip`, `/view-trip/:tripId`, and `/my-trips`. A global `Header` and `Toaster` mount above the router.
- **Home experience**: `src/App.jsx` renders a `Hero` component to introduce the app and CTA to start planning.
- **Trip creation flow**: `src/create-trip/index.jsx` collects input. It uses:
  - `ModernPlacesAutocomplete` for destination search via Places Autocomplete (`places:autocomplete`) and optional details fetch.
  - Budget and traveler selectors from constants in `src/constants/options.jsx`.
  - A prompt template (`AI_PROMPT`) to build a final prompt for Gemini.
  - `chatSession` from `src/service/AIModel.jsx` to call Gemini 2.5 Pro and receive JSON text.
  - On success, the JSON is parsed and saved as a trip via `saveTrip` in `src/service/localStorage.jsx`, then navigates to `/view-trip/:tripId`.
- **AI integration**: `src/service/AIModel.jsx` configures Gemini with `VITE_GOOGLE_GEMINI_AI_API_KEY`, sets `responseMimeType` to `application/json`, and exposes `chatSession` plus a debug helper `listAvailableModels()`.
- **Place detail and photos**: `src/service/GlobalApi.jsx` posts to `places:searchText` with a restricted `X-Goog-FieldMask` and constructs a `PHOTO_REF_URL`. `src/view-trip/components/InfoSection.jsx` uses this to display a hero image for the selected destination.
- **Local persistence**: `src/service/localStorage.jsx` implements `getAllTrips`, `saveTrip`, `getTripById`, and `deleteTrip` using a single storage key (`ai-trip-planner-trips`). This mirrors typical Firestore-style helpers but entirely client-side.

### Core features
- **AI-powered itinerary**: Multi-day plan including attractions, times, ratings, ticket pricing, and descriptions.
- **Hotel recommendations**: A curated list returned by Gemini with name, address, price, rating, and image URL.
- **Destination context**: Places photo and metadata loaded from Google Places for visual authenticity.
- **Create, view, and revisit trips**: New trips are created in `/create-trip`, shown in `/view-trip/:tripId`, and listed under `/my-trips` from local storage.
- **Fast, responsive UI**: Tailwind and shadcn-style components yield clean, mobile-friendly layouts. Toasts via `sonner` provide immediate feedback.

### Data flow end to end
1. User enters destination (autocomplete) + selects days, budget, travelers.
2. App builds a structured prompt and sends it to Gemini using `chatSession.sendMessage(FINAL_PROMPT)`.
3. Gemini returns a JSON string (itinerary + hotels). The app parses and persists it with `saveTrip`.
4. Router navigates to `view-trip/:tripId`. Components render:
   - `InfoSection`: Loads destination image via Places SearchText + Photo API URL.
   - `Hotels`: Maps over `trip.tripData.hotel_options` to cards.
   - `PlacesToVisit`: Renders day-by-day plans from `trip.tripData.itinerary`.
5. `MyTrips` lists saved trips from `localStorage` for quick access.

### Environment and configuration
Add the following to `.env` (Vite uses import-time vars):
- `VITE_GOOGLE_PLACE_API_KEY` — required by autocomplete, place details, and photos.
- `VITE_GOOGLE_GEMINI_AI_API_KEY` — required by Gemini for itinerary generation.

Restrict both keys in Google Cloud to the specific APIs and domains you deploy from. Since this is a client-only app, do not ship unrestricted keys.

### Codebase structure (high-level)
- `src/main.jsx`: Router + global UI providers.
- `src/App.jsx`: Home page with `Hero`.
- `src/create-trip/`: User inputs and AI invocation.
- `src/view-trip/[tripId]/`: Trip detail page + subcomponents for info, hotels, and places.
- `src/my-trips/`: List and render previously saved trips.
- `src/service/`: `AIModel.jsx` (Gemini), `GlobalApi.jsx` (Places), `localStorage.jsx` (persistence).
- `src/components/custom/`: `Header.jsx`, `Hero.jsx`, `ModernPlacesAutocomplete.jsx`.
- `src/components/ui/`: Shared UI primitives (buttons, inputs, dialog, popover, toasts).

### Development, build, and deploy
- Run locally with `npm run dev` (Vite). The default URL is `http://localhost:5173`.
- Build with `npm run build`; static assets can be hosted on any CDN or platform. A `vercel.json` is included for convenient Vercel deployments.

### Extensibility ideas
- Add authentication and move persistence to a backend (e.g., Firebase, Supabase) while keeping local caching for offline reads.
- Add maps and directions (e.g., Maps JavaScript API) and booking deep-links.
- Add multi-currency budgets, translations, and smarter prompt engineering based on seasonality.

### Privacy and reliability notes
- All data is stored in-browser. Clearing site data will remove saved trips.
- API calls are made client-side; secure your API keys with proper restrictions.
- The app handles common API errors with toasts and basic fallbacks (e.g., manual place entry if autocomplete details fail).

