"use client"
import React, { useState } from 'react'
import { Inter, Fira_Mono } from 'next/font/google'
import { LoadingButton } from './LoadingButton'


const inter = Inter({ subsets: ['latin'] }) 
export const firaMono = Fira_Mono({ 
    weight: ['400', '700'],
    subsets: ['latin'] 
})



export const WaitListForm = () => {
    const circles = Array.from({length: 20})
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const rows = [
        circles.slice(0, 7),
        circles.slice(8, 17),
       
    ]

    const dummySubmit = (e: React.FormEvent) => {  
        e.preventDefault();
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            setIsSuccess(true);
        }, 2000);
        setTimeout(() => {
            setIsSuccess(false);
        }, 4000)
        console.log("Submitted")
    }
  return (
    <div className={`flex flex-col items-center justify-center text-center p-4 w-full md:max-w-[520px] ${inter.className}`}>
        <h1 className={`${firaMono.className} text-4xl font-bold mb-4 w-full text-center`}>Join the Waitlist</h1>
        <p className="mb-4">

            Join 1,200 early members already on the waitlist and be among the first to experience our launch.
        </p>
        <form onSubmit={dummySubmit} className="flex flex-col md:flex-row gap-4 md:space-y-4 w-full">
            <input 
                type="email"    
                placeholder="Enter your email"
                className="p-2 border flex-1 border-(--border-color) sm:w-full outline-none 
                focus:ring-2 ring-gray-200 transition-all duration-500"
            />
           
            <LoadingButton loading={isLoading} isSuccess={isSuccess} successMessage={"Done 🎉"}>Join Waitlist</LoadingButton>
        </form>
        <div className='flex flex-col gap-2 items-center justify-center mt-4'>
            {
                rows.map((row, i) => 
                    <div key={i} className='flex gap-2 flex-wrap justify-center md:flex-nowrap md:flex-row'>
                        {
                            row.map((_, i) => 
                                <div key={i} className='w-10 h-10 rounded-full bg-gray-200'>

                                </div>
                            )
                        }
                    </div>
                )
            }
        </div>
        {/* <p className="mt-4 text-gray-600">We will notify you when we launch!</p> */}
    </div>
  )
}
