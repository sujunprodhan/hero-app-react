import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import Roots from './Roots/Roots';
import { createBrowserRouter, RouterProvider } from 'react-router';
import Home from './Pages/Home';
import Apps from './Pages/Apps';
import Installation from './Pages/Installation';
import AppDetails from './Pages/AppDetails';
import ErrorPage from './Pages/ErrorPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Roots />,
    children: [
      {
        path: '/',
        element: <Home />,
      },
      {
        path: '/apps',
        element: <Apps />,
      },
      {
        path: '/installation',
        element: <Installation />,
      },
      {
        path: '/appdetails/:id',
        element: <AppDetails />,
      },
      {
        path:'*',
        element:<ErrorPage/>
      }
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
