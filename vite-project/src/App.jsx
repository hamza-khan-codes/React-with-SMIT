// import Home from "./componets/Home";
// import Form from "./componets/materIalUI/Form";
// import UI from "./componets/materIalUI/UI";
// import Profile from "./componets/Profile";
// import { useTheme } from "./hooks/useTheme";

import { supabase } from "./lib/clientSecret";

// export default function App() {

//   const { lightTmeme,
//     darkTheme,
//     theme } = useTheme()
//   console.log(theme) // why undifine

//   return (
//     <div>
//       <Home isDark={theme == "dark" ? true : false} fn={() => {
//         if (theme === "dark") lightTmeme()
//         else darkTheme()
//       }} />
//     </div>
//   )
// }




export default function App() {
  
  const insertData = async (data) => {
    const { error } = await supabase
      .from("users")
      .insert({
        name: data.name,
        email: data.email,
      });

    if (error) {
      console.error(error.message);
      return;
    }

    console.log("User inserted successfully!");
  };


  return (
    <div>
      <button
        onClick={() =>
          insertData({
            name: "Hamza",
            email: "hamza@example.com",
          })
        }
      >
        Insert User
      </button>
    </div>
  );
}

