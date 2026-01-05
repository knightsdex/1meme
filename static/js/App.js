import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MemeHome from "./pages/MemeHome";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MemeHome />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
