import React, { useState, useEffect, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

const ModernPlacesAutocomplete = ({ onPlaceSelect, placeholder = "Enter destination..." }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const inputRef = useRef(null);
  const suggestionsRef = useRef(null);

  const API_KEY = import.meta.env.VITE_GOOGLE_PLACE_API_KEY;

  // Debounce search
  useEffect(() => {
    if (!query.trim() || !API_KEY) {
      setSuggestions([]);
      setIsLoading(false);
      return;
    }

    const timeoutId = setTimeout(() => {
      searchPlaces(query);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [query, API_KEY]);

  const searchPlaces = async (searchQuery) => {
    if (!API_KEY) {
      toast.error('Google Places API key not configured. Please check your environment variables.');
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(
        `https://places.googleapis.com/v1/places:autocomplete`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Goog-Api-Key': API_KEY,
            'X-Goog-FieldMask': 'suggestions.placePrediction.place,suggestions.placePrediction.text'
          },
          body: JSON.stringify({
            input: searchQuery,
            includedRegionCodes: ['us', 'in', 'gb', 'ca', 'au'], // Add more countries as needed
            languageCode: 'en'
          })
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      if (data.suggestions) {
        const placeSuggestions = data.suggestions
          .filter(suggestion => suggestion.placePrediction)
          .map(suggestion => ({
            placeId: suggestion.placePrediction.place,
            description: suggestion.placePrediction.text.structuredFormat?.mainText || suggestion.placePrediction.text.text,
            secondaryText: suggestion.placePrediction.text.structuredFormat?.secondaryText || ''
          }));
        
        setSuggestions(placeSuggestions);
      } else {
        setSuggestions([]);
      }
    } catch (error) {
      console.error('Places API Error:', error);
      toast.error('Error loading places. Please check your API configuration.');
      setSuggestions([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePlaceSelect = async (suggestion) => {
    console.log('Place selected:', suggestion);
    setQuery(suggestion.description);
    setSelectedPlace(suggestion);
    setShowSuggestions(false);
    
    // Get place details
    try {
      const response = await fetch(
        `https://places.googleapis.com/v1/places/${suggestion.placeId}`,
        {
          headers: {
            'X-Goog-Api-Key': API_KEY,
            'X-Goog-FieldMask': 'displayName,formattedAddress,location'
          }
        }
      );

      if (response.ok) {
        const placeDetails = await response.json();
        const placeData = {
          label: suggestion.description,
          value: suggestion.placeId,
          placeId: suggestion.placeId,
          details: placeDetails
        };
        console.log('Calling onPlaceSelect with:', placeData);
        onPlaceSelect(placeData);
      } else {
        // Fallback if place details fail
        const placeData = {
          label: suggestion.description,
          value: suggestion.placeId,
          placeId: suggestion.placeId
        };
        console.log('Calling onPlaceSelect with fallback:', placeData);
        onPlaceSelect(placeData);
      }
    } catch (error) {
      console.error('Error fetching place details:', error);
      // Fallback
      const placeData = {
        label: suggestion.description,
        value: suggestion.placeId,
        placeId: suggestion.placeId
      };
      console.log('Calling onPlaceSelect with error fallback:', placeData);
      onPlaceSelect(placeData);
    }
  };

  const handleInputChange = (e) => {
    setQuery(e.target.value);
    setShowSuggestions(true);
    if (!e.target.value) {
      setSelectedPlace(null);
      onPlaceSelect(null);
    }
  };

  const handleInputFocus = () => {
    if (suggestions.length > 0) {
      setShowSuggestions(true);
    }
  };

  const handleInputBlur = (e) => {
    // If user typed something but didn't select from suggestions, create a manual entry
    if (query.trim() && !selectedPlace) {
      const manualPlaceData = {
        label: query.trim(),
        value: query.trim(),
        placeId: null,
        isManual: true
      };
      console.log('Manual location entry:', manualPlaceData);
      onPlaceSelect(manualPlaceData);
    }
    
    // Delay hiding suggestions to allow clicking on them
    setTimeout(() => {
      if (!suggestionsRef.current?.contains(document.activeElement)) {
        setShowSuggestions(false);
      }
    }, 200);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && query.trim() && !selectedPlace) {
      const manualPlaceData = {
        label: query.trim(),
        value: query.trim(),
        placeId: null,
        isManual: true
      };
      console.log('Manual location entry on Enter:', manualPlaceData);
      onPlaceSelect(manualPlaceData);
      setShowSuggestions(false);
    }
  };

  return (
    <div className="relative">
      <Input
        ref={inputRef}
        value={query}
        onChange={handleInputChange}
        onFocus={handleInputFocus}
        onBlur={handleInputBlur}
        onKeyPress={handleKeyPress}
        placeholder={placeholder}
        className="w-full"
      />
      
      {isLoading && (
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900"></div>
        </div>
      )}

      {showSuggestions && suggestions.length > 0 && (
        <div 
          ref={suggestionsRef}
          className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-y-auto"
        >
          {suggestions.map((suggestion, index) => (
            <div
              key={index}
              className="px-4 py-2 hover:bg-gray-100 cursor-pointer border-b border-gray-100 last:border-b-0"
              onClick={() => handlePlaceSelect(suggestion)}
            >
              <div className="font-medium text-sm">{suggestion.description}</div>
              {suggestion.secondaryText && (
                <div className="text-xs text-gray-500">{suggestion.secondaryText}</div>
              )}
            </div>
          ))}
        </div>
      )}

      {showSuggestions && suggestions.length === 0 && query.trim() && !isLoading && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg">
          <div className="px-4 py-2 text-sm text-gray-500">No places found</div>
        </div>
      )}
    </div>
  );
};

export default ModernPlacesAutocomplete;
