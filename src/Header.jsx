import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { KeleContext } from './UseContextClass'

function Header() {
  let {myTheme,setTheme} = useContext(KeleContext)
  function ayo() {
    
    if (myTheme ) {
        setTheme(false)
    } else {
        setTheme(true)
    }
  }
  
  return (
    <div className='flex justify-between items-center text-white bg-amber-950 px-5 h-16'>
        <h1>LOGO</h1>
        <nav>
            <ul className='flex gap-5'>
                <Link><li>Home</li></Link>
                <Link><li>About</li></Link>
                <Link><li>Service</li></Link>
            </ul>
        </nav>
        <div onClick={ayo} className='bg-amber-700  cursor-pointer px-5 py-2 rounded-xl'>
            <p>Light Mode</p>
        </div>
    </div>
  )
}

export default Header