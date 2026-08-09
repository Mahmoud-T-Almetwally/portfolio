import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/NavBar';
import Footer from './components/Footer';
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import BlogsPage from './pages/BlogsPage';
import ProjectTemplate from './pages/ProjectTemplate';
import BlogTemplate from './pages/BlogTemplate';
import ScrollToTop from './components/ScrolltoTop';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-slate-bg flex flex-col">
        <Navbar />
        <main className="flex-grow z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutPage />} />
            
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectTemplate />} />
            
            <Route path="/blog" element={<BlogsPage />} />
            <Route path="/blog/:slug" element={<BlogTemplate />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;