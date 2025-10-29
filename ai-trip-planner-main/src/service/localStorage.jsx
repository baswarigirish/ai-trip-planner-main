// Local storage service to replace Firebase Firestore
// This service provides the same interface as Firebase but uses localStorage

const STORAGE_KEY = 'ai-trip-planner-trips';

// Get all trips from localStorage
export const getAllTrips = async () => {
  try {
    const trips = localStorage.getItem(STORAGE_KEY);
    return trips ? JSON.parse(trips) : [];
  } catch (error) {
    console.error('Error getting trips from localStorage:', error);
    return [];
  }
};

// Save a trip to localStorage
export const saveTrip = async (tripData) => {
  try {
    const existingTrips = await getAllTrips();
    const newTrip = {
      ...tripData,
      id: tripData.id || Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    
    const updatedTrips = [...existingTrips, newTrip];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTrips));
    return newTrip;
  } catch (error) {
    console.error('Error saving trip to localStorage:', error);
    throw error;
  }
};

// Get a specific trip by ID
export const getTripById = async (tripId) => {
  try {
    const trips = await getAllTrips();
    return trips.find(trip => trip.id === tripId) || null;
  } catch (error) {
    console.error('Error getting trip by ID:', error);
    return null;
  }
};

// Delete a trip by ID
export const deleteTrip = async (tripId) => {
  try {
    const trips = await getAllTrips();
    const updatedTrips = trips.filter(trip => trip.id !== tripId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTrips));
    return true;
  } catch (error) {
    console.error('Error deleting trip:', error);
    return false;
  }
};

// Clear all trips (useful for testing)
export const clearAllTrips = () => {
  localStorage.removeItem(STORAGE_KEY);
};
