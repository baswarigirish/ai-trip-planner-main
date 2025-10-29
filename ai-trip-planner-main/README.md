                  
<h1 align="center" style="font-weight: bold;">Full-Stack Trip Planner Web App</h1>

<p align="center">
<a href="#tech">Technologies |</a>
<a href="#features">Features |</a>
<a href="#layout">Layout |</a>
<a href="#pre">Prerequisites |</a>
<a href="#setup">Setup</a>
 
</p>

<p align="center">A full-stack web application that helps users plan their trips by providing AI-powered recommendations for travel itineraries, places to visit, and hotels. This app integrates Google Generative AI for dynamic travel planning, localStorage for data storage, and Google Places API for fetching detailed information about places and hotels. No authentication required - works as a plain web app! </p>


<h3 align="center">
<a href="https://ai-trip-planner-girish.vercel.app/" target="_blank">📱 Visit this Project</a>
</h3> <br>

<h2 id="technologies">💻 Technologies</h2>

<b><em>Frontend:</b></em>

- React: For building the user interface and handling frontend logic.
- TailwindCSS: For styling and responsive design.
- Axios: For making HTTP requests to external APIs.

<b><em>Backend & Services:</b></em>
- Google Generative AI API: For generating AI-powered travel recommendations and itineraries.
- Google Places API: For retrieving detailed information about places, hotels, and their photos.
- localStorage: For storing and managing trip data locally (Firebase removed).

<br><h2 id="features">🚀 Features</h2>

- AI-Powered Travel Plans: Generate personalized travel itineraries and hotel recommendations using Google Generative AI.
- Dynamic Place Information: Retrieve and display detailed information and photos of places and hotels using Google Places API.
- Interactive UI: User-friendly and responsive interface designed with TailwindCSS.
- Local Data Storage: Persistent storage of trip data in browser localStorage.
- Travel Itineraries: Detailed daily travel plans including attractions, timings, and ticket pricing.
- No Authentication Required: Works as a plain web app without any login requirements.

 
<br><h2 id="layout">🎨 Layout</h2>

<p>
Home Page:
<img src="https://github.com/girishbaswar/ai-trip-planner/blob/main/public/asset/1.1.png" alt="">

Create Trip Page:
<img src="https://github.com/girishbaswar/ai-trip-planner/blob/main/public/asset/4.4.png" alt="">

View Trip Page: AI-generated Hotel Recommendations & Places to Visit
<img src="https://github.com/girishbaswar/ai-trip-planner/blob/main/public/asset/7.png" alt="" width="75%" align="center">

My Trips Page:
<img src="https://github.com/girishbaswar/ai-trip-planner/blob/main/public/asset/6.png" alt="">

Responsive view on mobile: <br>
<img src="https://github.com/girishbaswar/ai-trip-planner/blob/main/public/asset/8.jpg" alt="" width="30%" align="center">
</p>
 

<h2 id="pre">🗁 Prerequisites</h2>

- Node.js & npm
- Google API Keys: Obtain API keys for Google Generative AI and Google Places API.

<h2 id="setup">⚙️ Setup Instructions</h2>

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-trip-planner-main
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory with the following variables:
   ```env
   # Google Places API Key (for location search and place details)
   # Get it from: https://developers.google.com/maps/documentation/places/web-service/get-api-key
   VITE_GOOGLE_PLACE_API_KEY=your_google_places_api_key_here
   
   # Google Gemini AI API Key (for AI trip planning)
   # Get it from: https://makersuite.google.com/app/apikey
   VITE_GOOGLE_GEMINI_AI_API_KEY=your_gemini_ai_api_key_here
   ```

4. **Get API Keys**
   
   **Google Places API Key:**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select existing one
   - Enable the Places API
   - Create credentials (API Key)
   - Restrict the API key to Places API for security
   
   **Google Gemini AI API Key:**
   - Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Sign in with your Google account
   - Create a new API key
   - Copy the generated key

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   
   Navigate to `http://localhost:5173` to view the application.

<h2 id="changes">🔄 Changes Made</h2>

- **Removed Firebase**: All Firebase dependencies and authentication have been removed
- **Added localStorage**: Trip data is now stored locally in the browser using localStorage
- **Simplified Setup**: No need for Firebase project setup or authentication configuration
- **Local Development**: The app now runs completely locally without external database dependencies

<h2 id="notes">📝 Notes</h2>

- Trip data is stored locally in your browser's localStorage
- Data will persist between sessions but will be lost if you clear browser data
- The app works offline for viewing saved trips (but requires internet for creating new trips)
- All API calls are made directly from the frontend (no backend server required)
