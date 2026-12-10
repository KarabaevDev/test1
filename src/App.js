import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
function App() {
  return (
      <>
        <Header/>
        <Home/>
        <About/>
        <Footer/>
      </>
  );
}

export default App;
