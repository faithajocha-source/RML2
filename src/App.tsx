import{Route, Routes , BrowserRouter} from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
function App(){
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" element={ <Home /> }/>
      <Route path="/About" element={ <About />}/>
      <Route path="/Services" element={<Services />}/>
      
    </Routes></BrowserRouter>
  )

}
export default App