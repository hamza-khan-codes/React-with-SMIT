import Home from "./componets/Home";
import Form from "./componets/materIalUI/Form";
import UI from "./componets/materIalUI/UI";
import Profile from "./componets/Profile";
import { useTheme } from "./hooks/useTheme";

export default function App() {

  const { lightTmeme,
    darkTheme,
    theme } = useTheme()
  console.log(theme) // why undifine

  return (
    <div>
      <Home isDark={theme == "dark" ? true : false} fn={() => {
        if (theme === "dark") lightTmeme()
        else darkTheme()
      }} />
    </div>
  )
}
