import { useLocation } from "react-router-dom"
import Navbar from "./components/Navbar"
import AppRouter from "./router/AppRouter"
import Footer from "./components/Footer"

function App() {
  const location = useLocation();

  return (
    <>
    <Navbar />  
    <AppRouter />
    {location.pathname == "/" ? null : <Footer /> }
   
    </>
  )
}

export default App
