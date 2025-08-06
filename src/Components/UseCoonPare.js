import React, { createContext } from 'react'
import { useState } from 'react'
import Child1 from './Child1'
import Child2 from './Child2'

export const datatrans=createContext()

function UseCoonPare() {
   const [isDark,setDark]=useState('')

   return (
    <datatrans.Provider value={{isDark}}>
    <div className={`${isDark? 'dark':'light'} app`}>
      <p>usecontext task one</p>
      <button onClick={()=>setDark(!isDark)}>ColorChange</button>
      <Child1 />

       
      <Child2 />

            
    </div>


    </datatrans.Provider>
  )
}

export default UseCoonPare
