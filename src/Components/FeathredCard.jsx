
import { Button } from '@heroui/react';
import Link from 'next/link';
import React from 'react';
import { FaArrowRight } from 'react-icons/fa';

const FeathredCard = () => {
    return (
        <div className='container mx-auto my-10 '>
            <div className='flex '>
                <div>
                    <h3 className='font-bold text-3xl '>Featured Destinations</h3>
                    <p>Handpicked travel experiences for the adventure seekers</p>
                </div>
               <div>
                 <Link href={"/destinations"}>
                <Button className={"rounded-none border border-blue-500"} variant='outline'>All Destinations <FaArrowRight /> </Button> </Link>
               </div>
            </div>
        </div>
    );
};

export default FeathredCard;