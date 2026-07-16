import React, { createContext, useState } from 'react'


export const NavbarContext = createContext()

const NavContext = ({children}) => {

  const [navopen, setnavOpen] = useState(false)

  return (
    <div>
      <NavbarContext.Provider value={[navopen, setnavOpen]}>
        {children}
      </NavbarContext.Provider>
    </div>
  )
}

export default NavContext
