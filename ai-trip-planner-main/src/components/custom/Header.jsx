import React from 'react'
import { Button } from '../ui/button'

function Header() {
  return (
    <div className='shadow-sm flex justify-between items-center px-6'>
      <img src="/logo.svg" alt="Logo" />
      <div className='flex items-center gap-3'>
        <a href="/create-trip">
          <Button variant="outline" className="rounded-full">+ Create Trip</Button>
        </a>
        <a href="/my-trips">
          <Button variant="outline" className="rounded-full">My Trips</Button>
        </a>
      </div>
    </div>
  )
}

export default Header