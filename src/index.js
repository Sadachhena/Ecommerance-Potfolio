import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import Layout from './Components/Layout/Layout';
import Home from './Components/Home/Home';
import Contact from './Components/Contact/Contact';
import About from './Components/About/About';
import Deals from './Components/Deals/Deal';
import Shop from './Components/Shop/Shop';
import ProductsAll from './Components/Product/ProuctsAll';


const root = ReactDOM.createRoot(document.getElementById('root'));

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        path: '/',
        element: <Home />
      },
      {
        path:'/contact-us',

        element:<Contact />
      },
      {
        path:'/about-us',
        element:<About />
      },
      {
        path:'/deal',
        element:<Deals />
      },
      {
        path:'/shop',
        element:<Shop />
      },
      {
        path:'/products-all',
        element:<ProductsAll />
      }
    ]
  }
]);

root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);