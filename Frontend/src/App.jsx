// import { Route, Routes } from "react-router-dom"
// import Home from "./pages/Home"
// import NewArrival from "./pages/NewArrival"
// import Collections from "./pages/Collections"
// import About from "./pages/About"
// import Layout from "./components/Layout"
// import Login from "./pages/Login";
// import Signup from "./pages/Signup";


// const App = () => {

//   return (
//     <>
//     <Routes>

//   <Route path="/" element={<Login />} />

//   <Route path="/signup" element={<Signup />} />

//   <Route path="/home" element={<Layout />}>
//       <Route index element={<Home />} />

//       <Route path="new-arrival" element={<NewArrival />} />

//       <Route path="collections" element={<Collections />} />

//       <Route path="about" element={<About />} />
//   </Route>

// </Routes>
//     </>
//   )
// }

// export default App

import { Route, Routes,Navigate } from "react-router-dom";
import Layout from "./components/Layout";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import NewArrival from "./pages/NewArrival";
import Collections from "./pages/Collections";
import About from "./pages/About";
import Account from "./pages/Account";
import Cart from "./pages/Cart";
const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replce />}/>

      {/* Login First */}
      <Route path="/login" element={<Login />} />

      <Route path="/signup" element={<Signup />} />

      {/* Website */}
      <Route path="/home" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="new-arrival" element={<NewArrival />} />
        <Route path="collections" element={<Collections />} />
        <Route path="about" element={<About />} />
        <Route path="account" element={<Account />} />
        <Route path="cart" element={<Cart />} />

      </Route>

    </Routes>
  );
};

export default App;
