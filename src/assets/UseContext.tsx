import React, { createContext, useContext } from 'react'

const themes = {
    light: {
        foreground: '#000000',
        background: '#eeeeee'
    },
    dark: {
        foreground: '#ffffff',
        background: '#eeeeee'
    }
};

const ThemeContext = createContext(themes.light);


const UseContext = () => {
    // const theme = useContext(ThemeContext);
  return (
   <ThemeContext.Provider value={themes.dark}>
    <Toolbar/>
   </ThemeContext.Provider>
      
   
  );
}

const Toolbar = () => {
    return (
        <div>
            <ThemedButton />
        </div>
    )
}

const ThemedButton = () => {
    const theme = useContext(ThemeContext);
    return (
        <button style={{background: theme.background, color: theme.foreground}}>
            soy un tema estilizado por un tema contexto
        </button>
    );
}


export default UseContext
