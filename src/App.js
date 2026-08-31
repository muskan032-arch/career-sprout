
import { BrowserRouter } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home/home";

function App() {
  return (
    <BrowserRouter>
      <div
        className="
          min-h-screen
          bg-white
          text-slate-900
          transition-colors duration-300

          dark:bg-slate-950
          dark:text-white
        "
      >
        <Navbar />
        <Home />
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;