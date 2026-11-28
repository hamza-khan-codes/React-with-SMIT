
import { useContext } from "react"
import { ThemeContext } from "../context/ThemeContext"

export const useTheme = () => {
    const themeContext = useContext(ThemeContext)

    return themeContext
}

