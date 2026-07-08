import {Routes,Route} from 'react-router-dom'
import Counter from "./Counter";
import Media from "./Media";
import Navtag from "./Navtag";
import Linktag from "./Linktag";
import Buttonnav from "./Buttonnav";
import Sidenav from "./nav/Sidenav"
import Topnav from "./nav/Topnav"
import Forms from "./forms/Forms"
import Render from "./Render";
import "./App.css";
function App(){
  return (<>
  <Topnav/>
      <div className="main">
  <Sidenav/>
  <div className="content">
  <Routes>
    <Route path="/media" element={<Media/>}/>
    <Route path="/counter" element={<Counter/>}/>
    <Route path="/navtag" element={<Navtag/>}/>
    <Route path="/linktag" element={<Linktag/>}/>
    <Route path="/" element={<Buttonnav/>}/>
    <Route path="/forms" element={<Forms/>}/>
    <Route path="/render" element={<Render/>}/>
  </Routes>
  </div>
  </div>
  </>
  )
}
export default App;