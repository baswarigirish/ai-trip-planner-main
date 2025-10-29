// Simple API Test Script
// Run this in browser console to test APIs

console.log("🧪 AI Trip Planner API Test");

// Test 1: Check if environment variables are loaded
console.log("\n1. Environment Variables Check:");
console.log("Gemini API Key:", import.meta.env.VITE_GOOGLE_GEMINI_AI_API_KEY ? "✅ Set" : "❌ Missing");
console.log("Places API Key:", import.meta.env.VITE_GOOGLE_PLACE_API_KEY ? "✅ Set" : "❌ Missing");

// Test 2: Test Gemini API
async function testGeminiAPI() {
  console.log("\n2. Testing Gemini API...");
  
  try {
    const { chatSession } = await import('./src/service/AIModel.jsx');
    
    const testPrompt = "Generate a simple 1-day travel plan for Tokyo in JSON format.";
    const result = await chatSession.sendMessage(testPrompt);
    
    console.log("✅ Gemini API Response:", result?.response?.text()?.substring(0, 100) + "...");
    return true;
  } catch (error) {
    console.log("❌ Gemini API Error:", error.message);
    return false;
  }
}

// Test 3: Test Google Places API
async function testPlacesAPI() {
  console.log("\n3. Testing Google Places API...");
  
  try {
    const { GetPlaceDetails } = await import('./src/service/GlobalApi.jsx');
    
    const testData = { textQuery: "Tokyo Japan" };
    const result = await GetPlaceDetails(testData);
    
    console.log("✅ Places API Response:", result.data.places?.length || 0, "places found");
    return true;
  } catch (error) {
    console.log("❌ Places API Error:", error.message);
    return false;
  }
}

// Run all tests
async function runTests() {
  const geminiResult = await testGeminiAPI();
  const placesResult = await testPlacesAPI();
  
  console.log("\n📊 Test Results:");
  console.log(`Gemini API: ${geminiResult ? "✅ Working" : "❌ Failed"}`);
  console.log(`Places API: ${placesResult ? "✅ Working" : "❌ Failed"}`);
  
  if (geminiResult && placesResult) {
    console.log("\n🎉 All APIs are working correctly!");
  } else {
    console.log("\n⚠️ Some APIs failed. Check your API keys and configuration.");
  }
}

// Run tests
runTests();
