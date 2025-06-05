import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import TodoWithAPI from "./pages/TodoWithAPI";
import CssModuleExample from "./components/CssModuleExample";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/todo/api" element={<TodoWithAPI />} />
      <Route path="/module-css" element={<CssModuleExample />} />
    </Routes>
  );
}

export default App;
