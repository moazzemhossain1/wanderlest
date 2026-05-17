import { Button } from "@heroui/react";
import Image from "next/image";
import { FaLocationDot } from "react-icons/fa6";
import { MdOutlineCallToAction, MdOutlineWifiCalling3 } from "react-icons/md";

import React from 'react';
import Link from "next/link";

const DestinationCrad = ({data}) => {
    const {duration,_id,country,destinationName,imageUrl}=data;
    return (
        <div>
            <div className='bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 group'>

                <div className='overflow-hidden'>
                    <Image
                        src={imageUrl}
                        width={400}
                        height={400}
                        alt='image'
                        className='w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500'
                    />
                </div>

                <div className='p-5 space-y-4'>

                    <div className='flex gap-2 items-center text-gray-500 text-sm'>
                        <FaLocationDot className='text-green-500 text-lg' />
                        <h3>{country}</h3>
                    </div>

                    <div className='flex items-center justify-between'>
                        <h3 className='font-bold text-2xl text-gray-800'>
                            {destinationName}
                        </h3>

                        <p className='font-bold text-2xl text-green-600'>
                            ${data.price}
                        </p>
                    </div>

                    <div className='flex gap-2 items-center text-gray-600'>
                        <MdOutlineCallToAction className='text-blue-500 text-xl' />
                        <h3>{duration}</h3>
                    </div>

                    <div className='pt-2'>
                       <Link href={`/destinations/${_id}`}>
                        <Button className='w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-6 rounded-2xl text-lg flex items-center gap-2'>
                            Booking Now
                            <MdOutlineWifiCalling3 className='text-xl' />
                        </Button>
                       </Link>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default DestinationCrad;