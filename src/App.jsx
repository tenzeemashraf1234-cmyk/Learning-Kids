import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Nav from "./Components/Nav/Nav";
import Home from "./pages/Home/Home";      
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import Stories from "./pages/Stories/Stories";
import Games from "./pages/Games/Games";
import GameDetail from "./pages/GameDetail/GameDetail";
import AlphabetGame from "./pages/Games/AlphabetGame";
import NumbersGame from "./pages/Games/Numbers";
import AnimalQuiz from "./pages/Games/AnimalQuiz";
import Footer from "./Components/Footer/Footer";
import ShapesGame from "./pages/Games/ShapesGame";
import "./App.css"; // we’ll put layout css here

function App() {
  return (
    <Router>
      <div className="app-layout">
        <Nav />

        {/* Main content area */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/stories" element={<Stories />} />
            <Route path="/games" element={<Games />} />

            <Route path="/game/:id" element={<GameDetail />} />
            <Route path="/games/alphabet" element={<AlphabetGame />} />
            <Route path="/games/numbers" element={<NumbersGame />} />
            <Route path="/games/animal-quiz" element={<AnimalQuiz />} />
            <Route path="/games/shapes" element={<ShapesGame />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
