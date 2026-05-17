import DestinationCrad from '@/Components/DestinationCrad';
import React from 'react';

const destinationPage =async () => {
    const res=await fetch(`${process.env.NEXT_PUBLIC-SURVER_URL}/destinations`,{
        headers:{
            authorization:"logged in"
        }
    })
    const datas=await res.json();
    console.log("destination data",datas)
    return (    
        <div className='container mx-auto'>
            <h3 className='text-5xl font-bold py-4 text-gray-300'>Explore All Destinations</h3>
           <p className='py-4 font-2x '>Find your perfect travel experience from our curated collection</p>
           <div className='grid grid-cols-1 lg:grid-cols-3 gap-3'>
            {
                datas.map(data => <DestinationCrad key={data._id} data={data}></DestinationCrad>)
            }
           </div>
        </div>
    );
};

export default destinationPage;