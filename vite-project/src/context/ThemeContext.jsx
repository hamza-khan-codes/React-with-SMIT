import { createContext, useState } from "react";

const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

const initialTheme = isDark ? "dark": "light"

export const ThemeContext = createContext(initialTheme)

export const ThemeProvider = ({children}) => {
    const [theme, setTheme] = useState(initialTheme)
    const lightTmeme = () => {
        setTheme("light")
    }
    const darkTheme = () => {
        setTheme("dark")
    }

    const value = {
        lightTmeme,
        darkTheme,
        theme
    }


    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    )


}