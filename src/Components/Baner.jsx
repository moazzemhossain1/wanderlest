import { Button, Separator } from '@heroui/react';
import { FaArrowRight } from "react-icons/fa";

import React from 'react';

const Baner = () => {
    return (
        <div className="bg-[url('/assets/banner.png')] text-white  flex justify-between flex-col items-center  gap-5 h-150">
            <div className='p-10 flex flex-col justify-center items-center text-center gap-3'>
                <h3 className='text-7xl'> Discover Your <br /> Next Adventure</h3>
                <p className="text-2xl">
                    Explore breathtaking destinations and create unforgettable memories
                    with <br /> our curated travel experiences.
                </p>
            </div>
            <div className='flex gap-5'>
                <button className="uppercase bg-cyan-500 px-5 py-3 cursor-pointer flex justify-center items-center gap-2">
                    Explore Now <FaArrowRight />
                </button>
                <button className="uppercase px-5 py-3 bg-white/50 cursor-pointer">
                    View Destination
                </button>
            </div>
            <div className="w-full bg-white/30 p-3 ">

    <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">

        {/* Location */}
        <div className="px-2">
            <h3 className="text-sm font-medium">Location</h3>
            <p className="text-xs text-gray-600">Address, City or Zip</p>
        </div>

        <div className="hidden lg:block w-px h-10 bg-gray-300"></div>

        {/* Date */}
        <div className="px-2">
            <h3 className="text-sm font-medium">Date/Duration</h3>
            <p className="text-xs text-gray-600">Anytime / 3 Days</p>
        </div>

        <div className="hidden lg:block w-px h-10 bg-gray-300"></div>

        {/* Budget */}
        <div className="px-2">
            <h3 className="text-sm font-medium">Budget</h3>
            <p className="text-xs text-gray-600">$0 - $3000</p>
        </div>

        <div className="hidden lg:block w-px h-10 bg-gray-300"></div>

        {/* People */}
        <div className="px-2">
            <h3 className="text-sm font-medium">People</h3>
            <p className="text-xs text-gray-600">5 - 10</p>
        </div>

        {/* Search Button */}
        <button className="bg-cyan-500 text-white py-2 px-5 rounded-md w-full lg:w-auto">
            Search
        </button>

    </div>

</div>

        </div>
    );
};

export default Baner;