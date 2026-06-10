import { Routes , Route } from "react-router-dom";
import Main from "./components/Main/Main";
import "./App.css";
import ShoppingCart from "./components/Shopping-cart/ShoppingCart";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Main />} />
      <Route path="/ShoppingCart" element={<ShoppingCart/>} />
    </Routes>
  );
}

export default App;
