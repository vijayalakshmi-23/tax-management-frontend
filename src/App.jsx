import { BrowserRouter, Routes, Route } from "react-router-dom";
import TaxCalculator from "./pages/TaxCalculator";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TaxCalculator />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;