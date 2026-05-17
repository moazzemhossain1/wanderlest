import UsersCard from '@/Components/UsersCard';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import React from 'react';

const myBookings =async () => {
    const session = await auth.api.getSession({
    headers: await headers() // you need to pass the headers object.
})
const user=session?.user;
 console.log(user)
//  return <p>hello</p>

const res=await fetch(`${NEXT_PUBLIC_SERVER_UR}/${user.id}`)
const users=await res.json();
console.log("userse",users)


    return (
        <div className='container mx-auto'>
            <h2 className='font-bold text-4xl  mt-8'> MY Bookings</h2>
            <p className='my-3'>Manage and view your upcoming travel plans</p>
            <div>
                {
                    users.map(user => <UsersCard key={user._id} user={user}></UsersCard> )
                }
            </div>
        </div>
    );
};

export default myBookings;