import React from 'react'
import { firaMono } from './waitlist'
import { ThemeToggle } from './themetoggle'

export const Header = () => {
  return (
    <div className='fixed w-full left-0 top-0 px-4 py-4 flex justify-between items-center'>
        <h1 className={`${firaMono.className} text-2xl font-bold`}>Notepad</h1>
        <ThemeToggle/>
    </div>
  )
}
