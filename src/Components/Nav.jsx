"use client";

// React
import { useState } from 'react';

// Next
import Image from "next/image";
import Link from 'next/link';

// LOGO
import LOGO from "../assets/imgs/icon.png"

// ICON
import { HiOutlineViewList } from "react-icons/hi";
import { MdOutlineDarkMode } from "react-icons/md";
import { MdDarkMode } from "react-icons/md";
import { IoCloseSharp } from "react-icons/io5";

// Redux Store
import { useDispatch } from 'react-redux';
import { openDarkMode, closeDarkMode } from '../redux/listSlice';


export default function Nav() {
    const [openList, setOpenList] = useState(false);

    // Dispatch
    const dispatch = useDispatch();

    return (
        <nav className="sticky top-0 z-40 backdrop-blur">
                <div className='flex flex-col dark:text-zinc-400'>
                    <div className="py-3 pt-7 px-5 flex justify-between items-center font-serif text-xl md:justify-evenly md:gap-10 lg:gap-36 bg-white/70 dark:bg-zinc-900/60 border-b border-transparent">
                        <Link onClick={() => { setOpenList(false) }} href="/" className="flex justify-center items-center gap-1">
                            <Image className="w-6 h-6 rounded-full dark:bg-zinc-400" src={LOGO} alt="Logo" width={24} height={24} />
                            <h2 className="font-bold">AYSHA</h2>
                        </Link>
                        <div className="gap-10 hidden md:flex">
                            <Link href="/about">About Me</Link>
                            <Link href="/projectes">Projectes</Link>
                            <Link href="/posts">Posts</Link>
                            <Link href="/contact">Contact</Link>
                        </div>
                        <div className="gap-10 hidden items-center md:flex">
                            <MdOutlineDarkMode className='dark:hidden' onClick={() => { dispatch(openDarkMode()) }} />
                            <MdDarkMode className="hidden dark:block" onClick={() => { dispatch(closeDarkMode()) }} />

                        </div>
                        <div className="flex items-center gap-10 md:hidden relative">
                            <MdOutlineDarkMode className='dark:hidden cursor-pointer' onClick={() => { dispatch(openDarkMode()) }} />
                            <MdDarkMode className="cursor-pointer hidden dark:block" onClick={() => { dispatch(closeDarkMode()) }} />
                            {
                                !openList &&
                                <HiOutlineViewList onClick={() => { setOpenList(true) }} />
                            }
                            {
                                openList &&
                                <IoCloseSharp onClick={() => { setOpenList(false) }} />
                            }
                        </div>
                    </div>
                    {
                        openList &&
                        <div className="flex flex-col items-center text-center gap-5 relative p-5 shadow-lg md:hidden dark:shadow-zinc-600">
                            <div className='pb-5 flex flex-col gap-2 border-b-2 w-3/4'>
                                <Link onClick={() => { setOpenList(false) }} href="/about">About Me</Link>
                                <Link onClick={() => { setOpenList(false) }} href="/projectes">Projectes</Link>
                                <Link onClick={() => { setOpenList(false) }} href="/posts">Posts</Link>
                                <Link onClick={() => { setOpenList(false) }} href="/contact">Contact</Link>
                            </div>
                            <div className='font-bold'>Welcom to my page</div>
                        </div>
                    }
                </div>
        </nav>
    )
}








