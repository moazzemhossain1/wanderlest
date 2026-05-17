"use client";
import Image from "next/image";
import { AlertDialog, Button } from '@heroui/react';
import { TrashBin } from '@gravity-ui/icons';
import { CiRead } from 'react-icons/ci';
import CancleBooking from './CancleBooking';
import { redirect } from "next/dist/server/api-utils";

const UsersCard = ({ user }) => {
    console.log("Moazzem",user._id)
    const handleBookingDelete=async()=>{
        const res=await fetch(`${process.env.NEXT_PUBLIC-SURVER_URL}/booking/${user._id}`,{
            method:"DELETE",
            headers:{
                 "Content-Type": "application/json",
            }
        })
        const booking=await res.json()
        console.log(booking)
        window.location.reload()
        redirect("/destinations")
    }

    return (
        <div className='flex gap-3 my-8 border p-5 shadow-2xl lg:min-w-2xl'>
            <div>
                <Image
                    src={user.imageUrl}
                    width={250}
                    height={250}
                    alt='Bookings image'
                />
            </div>

            <div className='space-y-2'>
                <h3 className='font-bold text-3xl '>{user.destinationName}</h3>
                <p>{new Date(user.departureDate).toLocaleString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric"

                })}</p>
                <p>booking Id{user._id}</p>
                <p className='font-bold text-3xl text-blue-500'>${user.price}</p>
                <div className='flex flex-row gap-2'>
                    <AlertDialog>
                        <Button className={"rounded-none"} variant="danger"><TrashBin></TrashBin>Delete</Button>
                        <AlertDialog.Backdrop>
                            <AlertDialog.Container>
                                <AlertDialog.Dialog className="sm:max-w-[400px]">
                                    <AlertDialog.CloseTrigger />
                                    <AlertDialog.Header>
                                        <AlertDialog.Icon status="danger" />
                                        <AlertDialog.Heading>Delete permanently?</AlertDialog.Heading>
                                    </AlertDialog.Header>
                                    <AlertDialog.Body>
                                        <p>
                                            This will permanently delete <strong>{user.userName}</strong> and all of its
                                            data. This action cannot be undone.
                                        </p>
                                    </AlertDialog.Body>
                                    <AlertDialog.Footer>
                                        <Button slot="close" variant="tertiary">
                                            Cancle

                                        </Button>
                                        <Button onClick={handleBookingDelete} slot="close" variant="danger">
                                            Delete


                                        </Button>
                                    </AlertDialog.Footer>
                                </AlertDialog.Dialog>
                            </AlertDialog.Container>
                        </AlertDialog.Backdrop>
                    </AlertDialog>

                    <Button className="rounded-none bg-blue-500 text-white" variant='outline'><CiRead />View</Button>
                </div>
            </div>

        </div>
    );
};

export default UsersCard;