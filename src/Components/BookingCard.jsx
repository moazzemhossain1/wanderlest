"use client";
import { authClient } from "@/lib/auth-client";

import { Calendar } from "@gravity-ui/icons";

import { Button, DateField, Label } from "@heroui/react";

import { Card } from '@heroui/react';
import React, { useState } from 'react';
import toast from "react-hot-toast";

const BookingCard = ({ singleData }) => {
    const { data: session } = authClient.useSession()


    const user = session?.user;
    console.log(user)

    const [ departureDate, setDepartureDate ] = useState(null)
    const { duration, description, _id, price, country, destinationName, imageUrl } = singleData;

    const handleBooking =async () => {
        const BookingCard = {
            userName: user?.name,
            userEmail: user?.email,
            userId: user?.id,
            userImage: user?.image,
            duration,
            
            description,
            _id,
            price,
            country,
            destinationName,
            imageUrl,
            departureDate:new Date(departureDate)


        }
        console.log("booking All", BookingCard)

        const res=await fetch(`${NEXT_PUBLIC_SERVER_UR}`,{
            method:"POST",
            headers:{
                 "Content-Type": "application/json",

            },
            body:JSON.stringify(BookingCard)
        })
        const data=await res.json()
        toast.success("Your booking success!")
        console.log(data)
    }

    return (
        <div className='mr-4 '>
            <Card className='bg-gray-100 border rounded-none p-5'>
                <p className='text-sm font-medium'>Startin from</p>
                <h3 className='font-bold text-2xl text-blue-500 '>${price}</h3>
                <DateField        onChange={setDepartureDate} className="w-[256px]" name="date">
                    <Label>Date</Label>
                    <DateField.Group>
                        <DateField.Input>{(segment) => <DateField.Segment segment={segment} />}</DateField.Input>
                    </DateField.Group>
                </DateField>
                <Button onClick={handleBooking} className={"rounded-none btn -w-full bg-blue-500"} >Booking Now</Button>

            </Card>

        </div>
    );
};

export default BookingCard;