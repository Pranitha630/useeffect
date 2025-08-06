import React, { createContext } from 'react'
export const langProvider=createContext()
function Child3() {
    
const translations = {
  en: {
    greeting: "Hello",
    welcome: "Welcome to the app",
  },
  ta: {
    greeting: "வணக்கம்",
    welcome: "앱த்திற்கு வரவேற்கிறோம்",
  },
  hi: {
    greeting: "नमस्ते",
    welcome: "ऐप में आपका स्वागत है",
  },
}


  return (
    <langProvider.Provider>
      <div>
   </div>
    </langProvider.Provider>
    
  )
}

export default Child3
