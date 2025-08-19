import React, { useContext } from 'react'
import { KeleContext } from './UseContextClass'

function Dashboard() {
  let {myTheme} = useContext(KeleContext)

  return (
    <div className={`h-screen ${myTheme == true ? " bg-sky-300 text-black" : " bg-slate-600 text-white"}`}>Dashboard</div>
  )
}

export default Dashboard