import { Link, Links, Route, Routes } from "react-router-dom";
import Home from "./pages/HomePg";
import Agency from "./pages/AgencyPg";
import Projects from "./pages/ProjectsPg";
import Navbar from './components/navigation/Navbar'
import NavMenu from "./components/navigation/NavMenu";



const App = () => {
  

  return (
    <div className="">
      <Navbar />
      <NavMenu />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/agency" element={<Agency />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="*" element={"404 page not found"} />
      </Routes>
    </div>
  );
};

export default App;
