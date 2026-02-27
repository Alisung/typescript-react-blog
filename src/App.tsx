import Page2 from "./Page2/Page2";
import Mainpage from "./Mainpage/Mainpage"
import { Route, Routes, BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { PostProvider } from "./context/PostContext";
import Login from "./Auth/Login";
import Signup from "./Auth/Signup";

function App() {
  return (
  <>
  <AuthProvider>
  <PostProvider>
  <BrowserRouter>
  <Routes>
    <Route path="/" element={<Mainpage/>} ></Route>
    <Route path="/page2/" element ={<Page2/>}></Route>
    <Route path="/login" element={<Login/>}></Route>
    <Route path="/signup" element={<Signup/>}></Route>
  </Routes>
  </BrowserRouter>
  </PostProvider>
  </AuthProvider>
  </>)
}

export default App;
