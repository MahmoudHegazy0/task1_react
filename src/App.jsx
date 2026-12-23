import React from "react";
import Home from "./componenets/Home/Home";
import About from "./componenets/About/About";
import Portfolio from "./componenets/Portfolio/Portfolio";
import Contact from "./componenets/Contact/Contact";
import { RouterProvider, createHashRouter } from "react-router-dom";

export default function App() {
  const routes = createHashRouter([
    { path: "/", element: <Home /> },
    { path: "/About", element: <About /> },
    { path: "/Portfolio", element: <Portfolio /> },
    { path: "/Contact", element: <Contact /> },
    { path: "*", element: <Home /> },
  ]);

  return <RouterProvider router={routes} />;
}
