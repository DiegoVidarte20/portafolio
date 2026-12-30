import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";


export default function App() {
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </Router>
  );
}
