import Home from "./components/Home/Home.js"
import Projects from "./components/Projects/Projects.js"
import Profile from "./components/Profile/Profile.js"
import {Routes,Route} from "react-router-dom"

const App=()=>(
  <Routes>
    <Route exact path="/" element={<Home/>}/>
    <Route exact path="projects/" element={<Projects/>}/>
    <Route exact path="profile/" element={<Profile/>}/>
  </Routes>
)
export default App;
