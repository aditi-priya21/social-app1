// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )


import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './pages/App';
import Main_page from './pages/main_page';
import Nike from './pages/nike';
import Detail from './pages/detail';
import Confirmation_page from './pages/confirmation_page';
import Login_page from './pages/login_page';
import Signup_page from './pages/signup_page';
import Admin_products from './pages/Admin_products';
import Cart from "./pages/cart";
import Admin_login from "./pages/Admin_login"
import Admin_page from './pages/Admin_page';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(

<BrowserRouter>
<Routes>
<Route path='/' element={<App/>}/>
<Route path='/main' element={<Main_page/>}/>
<Route path='/nike' element={<Nike/>}/>
<Route path='/detail' element={<Detail/>}/>
{/* <Route path='/confirm' element={<Confirmation_page/>}/> */}

<Route path='/confirm/:id' element={<Confirmation_page/>}/>
  <Route path="/nike/:id/Womens" element={<Nike />} />

<Route path='/login' element={<Login_page/>}/>
<Route path='/signup' element={<Signup_page/>}/>
<Route path="/admin/products" element={<Admin_products />} />
<Route path="/cart" element={<Cart />} />
<Route path="/admin" element={<Admin_page />} />
<Route path="/admin_login" element={<Admin_login/>}/>
<Route path="*" element={<h1>404 Not Found</h1>} />

</Routes>
</BrowserRouter>

);


