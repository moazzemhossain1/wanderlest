import { getDataDetiles } from '@/app/lip/data';
import BookingCard from '@/Components/BookingCard';
import EdatingPage from '@/Components/EdatingPage';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { FaArrowRight } from 'react-icons/fa';
import { FaLocationDot } from 'react-icons/fa6';
import { MdOutlineCallToAction } from 'react-icons/md';
import { TiEdit } from 'react-icons/ti';

const Detilespage = async ({ params }) => {

   
    const { id } = await params;
    const singleData = await getDataDetiles(id)
    console.log(singleData)
    const { duration,description, _id, price, country, destinationName, imageUrl } = singleData;

    return (

        <div className='container max-w-8xl mx-auto my-10'>
            <div className=' mb-3 flex justify-between items-center '>
                
                <Link className='btn ' href={"/destinations"}>Back destination<FaArrowRight /></Link>
                <EdatingPage singleData={singleData}></EdatingPage>
                
            </div>
            <div className='bg-white  shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 group'>

                <div className='overflow-hidden'>
                    <Image
                        src={imageUrl}
                        width={400}
                        height={400}
                        alt='image'
                        className='w-full h-100 object-cover group-hover:scale-105 transition-transform duration-500  '
                    />
                </div>

                <div className='sm:flex flex-col items-center justify-center mt-5 lg: flex flex-row justify-between items-center'>
                    <div className='p-5 space-y-4'>

                    <div className='flex gap-2 items-center text-gray-500 text-sm'>
                        <FaLocationDot className='text-green-500 text-lg' />
                        <h3>{country}</h3>
                    </div>

                    <div className='flex items-center justify-between'>
                        <h3 className='font-bold text-2xl text-gray-800'>
                            {destinationName}
                        </h3>

                       
                    </div>

                    <div className='flex gap-2 items-center text-gray-600'>
                        <MdOutlineCallToAction className='text-blue-500 text-xl' />
                        <h3>{duration}</h3>
                    </div>

                    <div className='pt-10 mb-5'>
                        <h3 className='font-medium text-2xl'>Overview</h3>
                       <h3>{description}</h3>
                    </div>

                </div>
                
                    <BookingCard singleData={singleData}></BookingCard>
                
                </div>
            </div>

        </div>





    )
};
export default Detilespage;