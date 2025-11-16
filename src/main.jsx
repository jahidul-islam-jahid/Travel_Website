
import './index.css'
import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from './Pages/HomePage/Home';
import Root from './Layout/Root';
import Trip from './Pages/TripPage/Trip';
import Destination from './Pages/Destination/Destination';
import Traveel from './Pages/Travel/Traveel';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children: [
      // { index: true, Component: Home },
      { index: true, 
        element:<Home></Home>
       },
      { path: "/trip", 
        element: <Trip></Trip>
       },
      { path: "/destination", 
        element: <Destination></Destination>
       },
      { path: "/travel", 
        element: <Traveel/>
       },
      { path: "/package", 
        element: <div>Package apge</div>
       },
      { path: "/testimonial", 
        element: <div>Testimonial</div>
       },
      { path: "/footer", 
        element: <div>Footer</div>
       },
    ],
  }
]);

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <RouterProvider router={router} />,
);
