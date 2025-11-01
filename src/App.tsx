import Page2 from "./Page2/Page2";
import Mainpage from "./Mainpage/Mainpage"
import { Route, Routes, BrowserRouter } from "react-router-dom";
function App() {


  return (
  <>
  <BrowserRouter>
  <Routes>
    <Route path="/" element={<Mainpage/>} ></Route>
    <Route path="/page2/" element ={<Page2/>}></Route>
  </Routes>
  </BrowserRouter>
  </>)
}

export default App;
