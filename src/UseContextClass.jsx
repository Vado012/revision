import React, { createContext, useState } from 'react'

export let KeleContext = createContext()

function UseContextClass({children}) {
    let [myTheme,setTheme] = useState(true)

  return (
    <KeleContext.Provider value={{myTheme,setTheme}}>
        {children}
    </KeleContext.Provider>
  )
}

export default UseContextClass