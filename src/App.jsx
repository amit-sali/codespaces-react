import "./App.css"
import Navigation from "./components/Navigation";
import HeroSection from "./components/Hero";
import Authentication from "./components/Authentication";
import DropFile from "./components/DropFile";

const App = () => {
  return (
    <div>
      <Navigation/>
      <Authentication/>
      <DropFile/>
    </div>
   
  );
};

export default App;
