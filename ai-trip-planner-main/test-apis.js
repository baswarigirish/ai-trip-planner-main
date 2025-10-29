// API Test Script for AI Trip Planner
// This script tests both Gemini API and Google Places API integration

import { GoogleGenerativeAI } from "@google/generative-ai";
import axios from "axios";

// Test Gemini API
async function testGeminiAPI() {
  console.log("🧪 Testing Gemini API...");
  
  const apiKey = process.env.VITE_GOOGLE_GEMINI_AI_API_KEY || "test_key";
  
  if (!apiKey || apiKey === "test_key") {
    console.log("❌ Gemini API Key not configured");
    return false;
  }
  
  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    
    const generationConfig = {
      temperature: 1,
      topP: 0.95,
      topK: 64,
      maxOutputTokens: 8192,
      responseMimeType: "application/json",
    };
    
    const chatSession = model.startChat({ generationConfig });
    
    const testPrompt = "Generate a simple travel plan for Paris for 2 days in JSON format with hotel options and itinerary.";
    const result = await chatSession.sendMessage(testPrompt);
    
    console.log("✅ Gemini API working correctly");
    console.log("Response preview:", result?.response?.text()?.substring(0, 200) + "...");
    return true;
    
  } catch (error) {
    console.log("❌ Gemini API Error:", error.message);
    return false;
  }
}

// Test Google Places API
async function testGooglePlacesAPI() {
  console.log("🧪 Testing Google Places API...");
  
  const apiKey = process.env.VITE_GOOGLE_PLACE_API_KEY || "test_key";
  
  if (!apiKey || apiKey === "test_key") {
    console.log("❌ Google Places API Key not configured");
    return false;
  }
  
  try {
    const BASE_URL = 'https://places.googleapis.com/v1/places:searchText';
    
    const config = {
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': [
          'places.photos',
          'places.displayName',
          'places.id'
        ]
      }
    };
    
    const testData = {
      textQuery: "Eiffel Tower Paris"
    };
    
    const response = await axios.post(BASE_URL, testData, config);
    
    if (response.data && response.data.places && response.data.places.length > 0) {
      console.log("✅ Google Places API working correctly");
      console.log("Found places:", response.data.places.length);
      return true;
    } else {
      console.log("❌ Google Places API returned no results");
      return false;
    }
    
  } catch (error) {
    console.log("❌ Google Places API Error:", error.message);
    return false;
  }
}

// Test Photo API
async function testPhotoAPI() {
  console.log("🧪 Testing Google Places Photo API...");
  
  const apiKey = process.env.VITE_GOOGLE_PLACE_API_KEY || "test_key";
  
  if (!apiKey || apiKey === "test_key") {
    console.log("❌ Google Places API Key not configured for photo test");
    return false;
  }
  
  try {
    // First get a place with photos
    const BASE_URL = 'https://places.googleapis.com/v1/places:searchText';
    
    const config = {
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': [
          'places.photos',
          'places.displayName',
          'places.id'
        ]
      }
    };
    
    const testData = {
      textQuery: "Eiffel Tower Paris"
    };
    
    const response = await axios.post(BASE_URL, testData, config);
    
    if (response.data && response.data.places && response.data.places.length > 0) {
      const place = response.data.places[0];
      if (place.photos && place.photos.length > 0) {
        const photoName = place.photos[0].name;
        const photoUrl = `https://places.googleapis.com/v1/${photoName}/media?maxHeightPx=1000&maxWidthPx=1900&key=${apiKey}`;
        
        // Test if photo URL is accessible
        const photoResponse = await axios.get(photoUrl);
        if (photoResponse.status === 200) {
          console.log("✅ Google Places Photo API working correctly");
          return true;
        }
      }
    }
    
    console.log("❌ Google Places Photo API test failed");
    return false;
    
  } catch (error) {
    console.log("❌ Google Places Photo API Error:", error.message);
    return false;
  }
}

// Main test function
async function runAPITests() {
  console.log("🚀 Starting API Tests for AI Trip Planner\n");
  
  const geminiResult = await testGeminiAPI();
  console.log("");
  
  const placesResult = await testGooglePlacesAPI();
  console.log("");
  
  const photoResult = await testPhotoAPI();
  console.log("");
  
  console.log("📊 Test Results Summary:");
  console.log(`Gemini API: ${geminiResult ? "✅ Working" : "❌ Failed"}`);
  console.log(`Google Places API: ${placesResult ? "✅ Working" : "❌ Failed"}`);
  console.log(`Photo API: ${photoResult ? "✅ Working" : "❌ Failed"}`);
  
  const allWorking = geminiResult && placesResult && photoResult;
  console.log(`\nOverall Status: ${allWorking ? "✅ All APIs Working" : "❌ Some APIs Failed"}`);
  
  if (!allWorking) {
    console.log("\n🔧 Troubleshooting Tips:");
    console.log("1. Make sure you have created a .env file with your API keys");
    console.log("2. Verify your API keys are valid and have proper permissions");
    console.log("3. Check that the APIs are enabled in your Google Cloud Console");
    console.log("4. Ensure you have sufficient quota for the APIs");
  }
  
  return allWorking;
}

// Export for use in other files
export { testGeminiAPI, testGooglePlacesAPI, testPhotoAPI, runAPITests };

// Run tests if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  runAPITests();
}
