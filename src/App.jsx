import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import TodoWithAPI from "./pages/TodoWithAPI";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/todo/api" element={<TodoWithAPI />} />
    </Routes>
  );
}

export default App;
