import Form from "./componets/materIalUI/Form";
import UI from "./componets/materIalUI/UI";
import Profile from "./componets/Profile";
import { useTheme } from "./hooks/useTheme";

export default function App() {

  const { theme } = useTheme()
  console.log(theme) // why undifine

  return (
    <div>
      App
      {/* <UI />
      <Form/> */}
      <Profile children={ "lja;lj"} />
    </div>
  )
}
