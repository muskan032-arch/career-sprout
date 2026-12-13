
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import Careers from "./pages/Careers";
import CareerDetails from "./pages/CareerDetails";
import Roadmap from "./pages/Roadmap";
import Login from "./pages/Login";
import Assessment from "./pages/assessment";
import Chat from "./pages/Chat";
import Resources from "./pages/Resources";
import About from "./pages/About";
function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-white">
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Home />
              <Footer />
            </>
          }
        />

        <Route
          path="/careers"
          element={
            <>
              <Navbar />
              <Careers />
              <Footer />
            </>
          }
        />

        <Route
          path="/careers/:slug"
          element={
            <>
              <Navbar />
              <CareerDetails />
              <Footer />
            </>
          }
        />

        <Route
          path="/careers/:slug/roadmap"
          element={
            <>
              <Navbar />
              <Roadmap />
              <Footer />
            </>
          }
        />

        <Route path="/login" element={<Login />} />

        <Route path="/resources" element={
          <>
            <Navbar />
            <Resources />
            <Footer />
          </>
        } />

        <Route
          path="/assessment"
          element={
            <>
              <Navbar />
              <Assessment />
              <Footer />
            </>
          }
        />
        <Route
          path="/chat"
          element={
            <>
              <Navbar />
              <Chat />
              
            </>
          }
        />
        <Route
          path="/about"
          element={
            <>
              <Navbar />
              <About />
              <Footer />
            </>
          }
        />

        {/* 404 Not Found */} 
        <Route
          path="*"
          element={
            <div className="p-10 text-center">
              <h1 className="text-3xl font-bold">404 - Page Not Found</h1>
              <a
                href="/"
                className="mt-4 inline-block text-indigo-600 underline"
              >
                Back to Home
              </a>
            </div>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
