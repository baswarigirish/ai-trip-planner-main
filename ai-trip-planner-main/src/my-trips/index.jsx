import React, { useEffect, useState } from 'react'
import { getAllTrips } from '@/service/localStorage';
import UserTripCardItem from './components/UserTripCardItem';

function MyTrips() {
    const [userTrips, setUserTrips] = useState([])

    useEffect(() => {
        GetUserTrips();
    }, [])

    const GetUserTrips = async () => {
        try {
            const trips = await getAllTrips();
            setUserTrips(trips);
        } catch (error) {
            console.error('Error getting trips:', error);
            setUserTrips([]);
        }
    }

    return (
        <div className='sm:px-10 md:px-32 lg:px-56 px-5 mt-10'>
            <h2 className='font-bold text-3xl'>My Trips</h2>
            <div className='grid grid-cols-2 mt-10 md:grid-cols-3 gap-5'>
                {userTrips?.length>0?userTrips.map((trip, index)=>(
                    <UserTripCardItem trip={trip} key={index} />
                )):[1,2,3,4,5,6].map((item, index)=>(
                    <div key={index} className='h-[220px] w-full bg-slate-200 animate-pulse rounded-xl'>

                    </div>
                ))}
            </div>
        </div>
    )
}

export default MyTrips