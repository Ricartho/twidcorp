import React from 'react';
import { createBrowserRouter, RouterProvider} from 'react-router-dom';


import Root from './root';
import Home from './pages/home';
import Profile from './pages/profile';
import Contact from './pages/contact';
import Products from './pages/products';
import ErrorPage from './errorPage.js';

function App() {

  const myRouter = createBrowserRouter([
    {
      path:'/',
      element:<Root/>,
      children: [
        {
          index: true,
          element:<Home />,
          errorElement: <ErrorPage />,
        },
        {
          path:'/profile',
          element:<Profile/>,
          errorElement: <ErrorPage />,
        },
        {
          path:'/contact',
          element:<Contact/>,
          errorElement: <ErrorPage />,
        },
        {
          path:'/products',
          element:<Products/>,
          errorElement: <ErrorPage />,
        }
      ],
      errorElement: <ErrorPage />,
    }
  ]);
  return (
   <RouterProvider router={myRouter} />
  );
}

export default App;
