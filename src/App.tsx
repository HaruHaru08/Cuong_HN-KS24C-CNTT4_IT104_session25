// import React from "react";

import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./page/Home";
import Contact from "./page/Contact";
import About from "./page/About";
import Login from "./page/Login";
import Register from "./page/Register";
import NotFound from "./page/NotFound";
import Product from "./page/Product";
import Detail from "./page/Detail";
import Header from "./page/Header";
import CustomLink from "./page/CustomLink";
import HomePage from "./page/HomePage";
import ListUser from "./page/ListUser";
import UserDetail from "./page/UserDetail";
import HomePageUser from "./page/HomePageUser";

export default function App() {
  const routers = createBrowserRouter([
    {
      path: "/",
      element: <Home></Home>,
    },
    {
      path: "/Contact",
      element: <Contact></Contact>,
    },
    {
      path: "/about",
      element: <About></About>,
    },
    {
      path: "/login",
      element: <Login></Login>,
    },
    {
      path: "/register",
      element: <Register></Register>,
    },
    {
      path: "/header",
      element: <Header></Header>,
      children: [
        {
          path: "home",
          element: <Home></Home>,
        },
        {
          path: "product",
          element: <Product></Product>,
        },
        {
          path: "detail",
          element: <Detail></Detail>,
        },
      ],
    },
    {
      path: "customLink",
      element: <CustomLink></CustomLink>,
      children: [
        {
          path: "home-page",
          element: <HomePage></HomePage>,
        },
      ],
    },
    {
      path: "list-user",
      element: <ListUser></ListUser>,
    },
    {
      path: "user-detail/:id",
      element: <UserDetail></UserDetail>,
    },
    {
      path: "home-page-user/:id",
      element: <HomePageUser></HomePageUser>,
    },
    {
      path: "/*",
      element: <NotFound></NotFound>,
    },
  ]);
  return (
    <div>
      <RouterProvider router={routers}></RouterProvider>
    </div>
  );
}
