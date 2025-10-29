import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { getTripById } from '@/service/localStorage';
import { toast } from 'sonner';
import InfoSection from '../components/InfoSection';
import Hotels from '../components/Hotels';
import PlacesToVisit from '../components/PlacesToVisit';
import Footer from '../components/Footer';

function Viewtrip() {
    const { tripId } = useParams();
    const [trip, setTrip] = useState([])

    useEffect(() => {
        tripId && GetTripData()
    }, [tripId])

    // used to get trip info from local storage
    const GetTripData = async () => {
        try {
            const tripData = await getTripById(tripId);
            
            if (tripData) {
                console.log("Trip data: ", tripData);
                setTrip(tripData);
            } else {
                console.log("No trip found");
                toast("No trip found");
            }
        } catch (error) {
            console.error("Error getting trip data:", error);
            toast("Error loading trip data");
        }
    }

    return (
        <div className='p-10 md:px-20 lg:px-44 xl:px-56'>
            {/* Information Section */}
            <InfoSection trip={trip} />

            {/* Recommended Hotels */}
            <Hotels trip={trip} />

            {/* Daily Plan */}
            <PlacesToVisit trip={trip} />

            {/* Footer */}
            <Footer trip={trip} />

        </div>
    )
}

export default Viewtrip