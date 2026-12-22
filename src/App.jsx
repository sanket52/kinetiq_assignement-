import { Route, Routes } from 'react-router-dom';
import PageLayout from './components/layout/PageLayout.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
export default function App() { return <PageLayout><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<Home/>}/></Routes></PageLayout>; }
