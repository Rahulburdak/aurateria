
import './App.css';
import Home from './components/routes/Home';
import {BrowserRouter , Route, Routes} from 'react-router-dom';
import React from 'react';
import About from './components/routes/About';
import Services from './components/routes/Services';
import Career from './components/routes/Career';
import Blogs from './components/routes/Blogs';
import Contactus from './components/routes/Contactus';
import { BlogProvider } from './components/context/blogContext';
import ViewServiceDetails from './components/routes/ViewServiceDetails';
import Apply from './components/routes/Apply';
import Freeconsult from './components/shared/viewservice/Freeconsult';
import Loader from './components/shared/loader/Loader';
import Viewblog from './components/shared/blogs/Viewblog';
import { TermsAndConditions } from './components/routes/Termcondition';
import { PrivacyPolicy } from './components/routes/Privicy';
function App() {
  return (
   <BrowserRouter>
   <BlogProvider>
   <Routes>
   <Route path='/' element={<Home/>} />
    <Route path='/about' element={<About/>} />
    <Route path='/services' element={<Services/>} />
    <Route path='/careers' element={<Career/>} />
    <Route path='/blogs' element={<Blogs/>} />
    <Route path='/contact' element={<Contactus/>} />
     <Route path='/apply' element={<Apply/>} />
    <Route path='/services/:name' element={<ViewServiceDetails/>}/>
    <Route path='/services/free-consult' element={<Freeconsult/>}/>
    <Route path='/view/:id' element={<Viewblog/>}/>
    <Route path='/terms' element={<TermsAndConditions/>}/>
    <Route path='/privicy' element={<PrivacyPolicy/>}/>
    
   </Routes>
   </BlogProvider>

   </BrowserRouter>
  );
}

export default App;
