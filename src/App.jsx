import React from "react";
import Mainayout from "./Compenents/Mainlay/Mainayout";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Description from "./Compenents/Description/Description";
import Recipes from "./Compenents/Recipes/Recipes";
import Notfound from "./Compenents/Notfound/Notfound";


const router = createBrowserRouter([
  {path: "",element: <Mainayout />,children:[
    {index:true,element:<Recipes/>},
    {path:"recipe/:id",element:<Description/>},
    {path:"*",element:<Notfound/>}
  ]}
]);

export default function App() {
  return<>
   <RouterProvider router={router}></RouterProvider>
  </>
}
