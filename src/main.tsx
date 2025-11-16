import { createRoot } from 'react-dom/client';
import './index.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Home from "./pages/Home.tsx"; // pastikan nama file dan import sesuai (huruf kecil)
import NotFound from "./pages/NotFound";

function App() {
  return (
    <Router>
      <Routes>
        {/* Halaman utama (Uploads) */}
        <Route path="/" element={<Index />} />

        {/* Halaman Home */}
        <Route path="/Home" element={<Home />} />

        {/* Jika route tidak ditemukan */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;

createRoot(document.getElementById('root')!).render(<App />);