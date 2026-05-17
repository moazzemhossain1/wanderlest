"use client"

import { authClient } from '@/lib/auth-client';
import { Avatar, Button } from '@heroui/react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const Naveber = () => {

    const {
        data: session,
        isPending, //loading state
        error, //error object
        refetch //refetch the session
    } = authClient.useSession()


    const user = session?.user;
    console.log(user)

    const handlesingOuat=async()=>{
        await authClient.signOut();
    }
    return (
        <div className="w-full">

            <div className="navbar bg-base-100 shadow-sm px-4 md:px-8">

                {/* LEFT SIDE */}
                <div className="navbar-start">

                    {/* Mobile Left Dropdown */}
                    <div className="dropdown lg:hidden">

                        <div
                            tabIndex={0}
                            role="button"
                            className="btn btn-ghost"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-5 w-5"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M4 6h16M4 12h8m-8 6h16"
                                />
                            </svg>
                        </div>

                        {/* Mobile Left Menu */}
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
                        >
                            <li>
                                <Link href="/">Home</Link>
                            </li>

                            <li>
                                <Link href="/destinations">
                                    Destinations
                                </Link>
                            </li>

                            <li>
                                <Link href="/my-booking">
                                    My Bookings
                                </Link>
                            </li>

                            <li>
                                <Link href="/admin">
                                    Admin
                                </Link>
                            </li>
                        </ul>

                    </div>

                    {/* Desktop Left Menu */}
                    <ul className="menu menu-horizontal hidden lg:flex gap-2">

                        <li>
                            <Link href="/">
                                Home
                            </Link>
                        </li>

                        <li>
                            <Link href="/destinations">
                                Destinations
                            </Link>
                        </li>

                        <li>
                            <Link href="/my-booking">
                                My Bookings
                            </Link>
                        </li>

                        <li>
                            <Link href="/admin">
                                Admin
                            </Link>
                        </li>
                        <li>
                            <Link href="/add-destinations">
                                Add Destinations
                            </Link>
                        </li>

                    </ul>

                </div>

                {/* MIDDLE IMAGE */}
                <div className="navbar-center">

                    <Link href={"/"}>
                        <Image
                            src="/assets/Wanderlast.png"
                            width={150}
                            height={150}
                            alt="logo"
                            className="w-[90px] sm:w-[110px] md:w-[130px] lg:w-[150px] h-auto"
                        />
                    </Link>

                </div>

                {/* RIGHT SIDE */}
                <div className="navbar-end">

                    {/* Desktop Right Menu */}
                    <ul className="menu menu-horizontal hidden lg:flex gap-2 flex justify-center items-center">

                        <li>
                            <Link href="/profile">
                                My Profile
                            </Link>
                        </li>

                        {user ?
                            <>
                                <div className='flex justify-center items-center gap-2'>
                                    <li>
                                        <Avatar>
                                            <Avatar.Image alt="John Doe" className='rounded-full' src={user?.image} />
                                            <Avatar.Fallback>{user.name.charAt(0)}</Avatar.Fallback>
                                        </Avatar>



                                    </li>
                                    <li>
                                        <Button onClick={handlesingOuat} className={"rounded-none"} variant="danger">Logout</Button>
                                    </li>
                                </div>


                            </> :
                            <>

                                <li>
                                    <Link href="/login">
                                        Login
                                    </Link>
                                </li>

                                <li>
                                    <Link href="/singup">
                                        Sign Up
                                    </Link>
                                </li>

                            </>





                        }

                    </ul>

                    {/* Mobile Right Dropdown */}
                    <div className="dropdown dropdown-end lg:hidden">

                        <div
                            tabIndex={0}
                            role="button"
                            className="btn btn-ghost"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-6 w-6"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0z"
                                />
                            </svg>
                        </div>

                        {/* Mobile Right Menu */}
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content mt-3 z-[1] right-0 p-2 shadow bg-base-100 rounded-box w-52"
                        >
                            <li>
                                <Link href="/profile">
                                    My Profile
                                </Link>
                            </li>

                            {user ?
                                <>
                                    <div className='flex justify-center items-center gap-2'>
                                        <li className='rounded-full '>
                                            <Avatar >
                                                <Avatar.Image alt="John Doe" src={user?.image} />
                                                <Avatar.Fallback>{user.name.charAt(0)}</Avatar.Fallback>
                                            </Avatar>



                                        </li>
                                        <li>
                                            <Button onClick={handlesingOuat} className={"rounded-none"} variant="danger">Logout</Button>
                                        </li>
                                    </div>


                                </> :
                                <>

                                    <li>
                                        <Link href="/login">
                                            Login
                                        </Link>
                                    </li>

                                    <li>
                                        <Link href="/singup">
                                            Sign Up
                                        </Link>
                                    </li>

                                </>





                            }



                        </ul>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default Naveber;