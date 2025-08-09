"use client"
import React from 'react'
import { useTheme } from 'next-themes'
import { signOut, useSession } from 'next-auth/react';
import { useState } from 'react';
import Link from 'next/link';
import { Info, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sun } from 'lucide-react';
import { Moon } from 'lucide-react';
import { X } from 'lucide-react';
import { Plus } from 'lucide-react';
import { LogOut } from 'lucide-react';
import { useEffect } from 'react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const Header = () => {
    const { theme, setTheme } = useTheme()
    const { data: session } = useSession();
    const [open, setOpen] = useState(false);

    const formatTimeDate = () => {
        const now = new Date();
        return now.toLocaleString('en-US', {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: 'numeric',
            minute: 'numeric',
            hour12: true
        })
    }

    const userPlaceHolder = session?.user?.name?.split(" ").map((name) => name[0]).join("")

    const handleLogout = async () => {
        await signOut({ callbackUrl: '/user-auth' })
    }


    return (
        <div className='flex items-center justify-between p-6 bg-white dark:bg-gray-900 border-b dark:border-gray-700'>
            <div className='flex items-center space-x-4'>
                <Link href='/' className='flex items-center space-x-2'>
                    <Video className='w-8 h-8 text-blue-500' />
                    <span className='hidden md:block text-xl font-semibold text-gray-800 dark:text-white'>
                        TH-Meet
                    </span>
                </Link>
            </div>
            <div className='flex items-center space-x-4'>
                <span className='text-md text-gray-500 dark:text-gray-200'>
                    {formatTimeDate()}
                </span>

                <Button variant="ghost" size="icon" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
                    {theme === 'dark' ? (
                        <Sun className='w-5 h-5 text-white' />
                    ) : (
                        <Moon className='w-5 h-5 text-blue-500' />
                    )}
                </Button>
                <Button variant='ghost' size='icon' className='hidden md:block'>
                    <Info className='w-5 h-5 mr-2 ml-2' />
                </Button>

                <DropdownMenu open={open} onOpenChange={setOpen}>
                    <DropdownMenuTrigger asChild>
                        <Avatar className='cursor-pointer'>
                            {session?.user?.image ? (
                                <AvatarImage
                                    src={session?.user?.image}
                                    alt={session?.user?.name}
                                    className='w-10 h-10 rounded-full object-cover border border-gray-300 dark:border-gray-600'
                                />
                            ) : (
                                <AvatarFallback className='text-lg dark:bg-gray-300'>{userPlaceHolder}</AvatarFallback>
                            )}
                        </Avatar>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className='w-80 p-4 text-center rounded-lg shadow-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700'>
                        <div className='flex items-center mb-2 justify-between'>
                            <span className='text-sm font-bold text-gray-800 dark:text-white'>
                                {session?.user?.email}
                            </span>
                            <Button className='rounded-full p-2' variant='ghost' size='icon' onClick={() => setOpen(false)}>
                                <X className='h-5 w-5' />
                            </Button>
                        </div>
                        <div className='flex flex-col items-center mb-4'>
                            <Avatar className='cursor-pointer'>
                                {session?.user?.image ? (
                                    <AvatarImage
                                        src={session?.user?.image}
                                        alt={session?.user?.name}
                                        className='w-20 h-20 mb-2 rounded-full object-cover border border-gray-300 dark:border-gray-600'
                                    />
                                ) : (
                                    <AvatarFallback className='text-2xl dark:bg-gray-300'>{userPlaceHolder}</AvatarFallback>
                                )}
                            </Avatar>
                            <h1 className='text-xl font-semibold mt-2'>
                                Hi, {session?.user?.name}!
                            </h1>
                        </div>
                        <div className='flex mb-4'>
                            <Button className='w-1/2 h-14 rounded-l-full' variant='outline'>
                                <Plus className='h-4 w-4 mr-2' />
                                Add Account
                            </Button>
                            <Button className='w-1/2 h-14 rounded-r-full' variant='outline' onClick={handleLogout}>
                                <LogOut className='h-4 w-4 mr-2' />
                                SignOut
                            </Button>
                        </div>
                        <div className='text-center text-sm text-gray-500 dark:text-gray-400'>
                            <Link href='#' className='hover:text-blue-500 dark:hover:text-blue-400'>
                                Privacy Policy
                            </Link>
                            {"  •  "}
                            <Link href='#' className='hover:text-blue-500 dark:hover:text-blue-400'>
                                Terms of Service
                            </Link>
                        </div>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
    
        </div>
    )
}

export default Header
