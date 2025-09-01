import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar/Navbar';
import Home from './pages/home/Home';
import { Route, Routes } from 'react-router-dom';
import AboutUs from './pages/About us/AboutUs';
import ArticlePage from './pages/articlePage/ArticlePage';
import CreateArticle from './pages/createArticle/CreateArticle';

function App() {
  return (
   
    <div>
        <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<AboutUs />}/>
        <Route path='/articlePage/:id' element={<ArticlePage />} />
        <Route path='/createArticle' element={<CreateArticle />} />
      </Routes>
       
    </div>
   
  );
}

export default App;
