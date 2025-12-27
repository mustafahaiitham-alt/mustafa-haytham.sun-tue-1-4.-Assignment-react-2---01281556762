import React from 'react'
import Sidenav from '../Sidenav/Sidenav'
import Recipes from '../Recipes/Recipes'
import Footer from '../Footer/Footer'
import { Outlet } from 'react-router'

export default function Mainayout() {
  return <>
<div className="flex">
  <Sidenav/>
  <Outlet></Outlet>
</div>
  <Footer/>
</>  
}
