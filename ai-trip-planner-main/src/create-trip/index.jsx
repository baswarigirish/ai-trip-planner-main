import { Input } from '@/components/ui/input';
import { AI_PROMPT, SelectBudgetOptions, SelectTravelList } from '@/constants/options';
import React, { useEffect, useState } from 'react'
import ModernPlacesAutocomplete from '@/components/custom/ModernPlacesAutocomplete'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner';
import { chatSession, listAvailableModels } from '@/service/AIModel';
import { saveTrip } from '@/service/localStorage';
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { useNavigate } from 'react-router-dom';

function CreateTrip() {
  const [place, setPlace] = useState();
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleInputChange = (name, value) => {
    console.log(`Setting ${name}:`, value);
    setFormData(prevData => {
      const newData = {
        ...prevData,
        [name]: value
      };
      console.log('Updated form data:', newData);
      return newData;
    });
  }

  useEffect(() => {
    console.log(formData)
  }, [formData])

  const onGenerateTrip = async () => {
    console.log('Form data validation:', {
      location: formData?.location,
      budget: formData?.budget,
      traveler: formData?.traveler,
      noOfDays: formData?.noOfDays,
      allFormData: formData
    });
    
    // More comprehensive validation
    const isLocationValid = formData?.location && formData?.location?.label && formData?.location?.label.trim() !== '';
    const isBudgetValid = formData?.budget && formData?.budget.trim() !== '';
    const isTravelerValid = formData?.traveler && formData?.traveler.trim() !== '';
    const isDaysValid = formData?.noOfDays && formData?.noOfDays.toString().trim() !== '' && !isNaN(formData?.noOfDays);
    
    console.log('Validation checks:', {
      isLocationValid,
      isBudgetValid,
      isTravelerValid,
      isDaysValid
    });
    
    if (!isLocationValid || !isBudgetValid || !isTravelerValid || !isDaysValid) {
      toast('Please fill all the details')
      return;
    }

    setLoading(true)

    // Debug: List available models
    try {
      await listAvailableModels();
    } catch (error) {
      console.log("Could not list models:", error);
    }

    try {
      const FINAL_PROMPT = AI_PROMPT
        .replace('{location}', formData?.location?.label)
        .replace('{totalDays}', formData?.noOfDays)
        .replace('{traveler}', formData?.traveler)
        .replace('{budget}', formData?.budget)
        .replace('{budget}', formData?.budget)
        .replace('{totalDays}', formData?.noOfDays)

      console.log('Sending prompt to Gemini:', FINAL_PROMPT);

      const result = await chatSession.sendMessage(FINAL_PROMPT);
      console.log('Gemini response:', result);
      console.log('Response text:', result?.response?.text());
      SaveAiTrip(result?.response?.text())
    } catch (error) {
      console.error('Error generating trip:', error);
      console.error('Error details:', {
        message: error.message,
        status: error.status,
        code: error.code,
        stack: error.stack
      });
      
      // More specific error messages
      if (error.message?.includes('API key')) {
        toast('Invalid API key. Please check your Gemini API configuration.');
      } else if (error.message?.includes('quota')) {
        toast('API quota exceeded. Please try again later.');
      } else if (error.message?.includes('permission')) {
        toast('API permission denied. Please check your API key permissions.');
      } else {
        toast(`Error generating trip: ${error.message || 'Unknown error'}`);
      }
      setLoading(false);
    }
  }

  const SaveAiTrip = async (TripData) => {
    const docId = Date.now().toString();
    
    try {
      // Save trip to local storage instead of Firebase
      const tripData = {
        userSelection: formData,
        tripData: JSON.parse(TripData),
        id: docId
      };
      
      await saveTrip(tripData);
      setLoading(false)
      navigate('/view-trip/' + docId)
    } catch (error) {
      console.error('Error saving trip:', error);
      toast('Error saving trip. Please try again.');
      setLoading(false)
    }
  }



  return (
    <div className='sm:px-10 md:px-32 lg:px-56 px-5 mt-10'>
      <h2 className='font-bold text-3xl'>Tell us your travel preferences🏕️🌴</h2>
      <p className='mt-3 text-gray-500 text-xl'>Just provide some basic information, and our trip planner will generate a customized itinerary based on your preferences.</p>

      <div className='mt-20 flex flex-col gap-10'>
        <div>
          <h2 className='text-xl my-3 font-medium'>What is destination of choice?</h2>
          <ModernPlacesAutocomplete
            onPlaceSelect={(place) => { 
              setPlace(place); 
              handleInputChange('location', place) 
            }}
            placeholder="Enter destination..."
          />
        </div>

        <div>
          <h2 className='text-xl my-3 font-medium'>How many days are you planning your trip?</h2>
          <Input placeholder={'Ex.4'} type='number' onChange={(e) => handleInputChange('noOfDays', e.target.value)} />
        </div>


        <div>
          <h2 className='text-xl my-3 font-medium'>What is Your Budget?</h2>
          <div className='grid grid-cols-3 gap-5 mt-5'>
            {SelectBudgetOptions.map((item, index) => (
              <div key={index}
                onClick={() => handleInputChange('budget', item.title)}
                className={`p-4 border cursor-pointer rounded-lg hover:shadow-lg ${formData?.budget == item.title && 'shadow-lg border-black'}`}>
                <h2 className='text-4xl'>{item.icon}</h2>
                <h2 className='font-bold text-lg'>{item.title}</h2>
                <h2 className='text-sm text-gray-500'>{item.desc}</h2>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className='text-xl my-3 font-medium'>Who do you plan on traveling with on your next adventure?</h2>
          <div className='grid grid-cols-3 gap-5 mt-5'>
            {SelectTravelList.map((item, index) => (
              <div key={index}
                onClick={() => handleInputChange('traveler', item.people)}
                className={`p-4 border cursor-pointer rounded-lg hover:shadow-lg ${formData?.traveler == item.people && 'shadow-lg border-black'}`}>
                <h2 className='text-4xl'>{item.icon}</h2>
                <h2 className='font-bold text-lg'>{item.title}</h2>
                <h2 className='text-sm text-gray-500'>{item.desc}</h2>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className='my-10 justify-end flex'>
        <Button disabled={loading} onClick={onGenerateTrip}>
          {loading ? <AiOutlineLoading3Quarters className='h-7 w-7 animate-spin' /> : 'Generate Trip'}
        </Button>
      </div>



    </div>
  )
}

export default CreateTrip