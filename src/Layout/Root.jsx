import React from 'react'
import { Outlet } from 'react-router'
import Header from '../Shared/Components/HeaderComponent/Header'
import Footer from '../Shared/Components/Footer/Footer'

function Root() {
  return (
    <div>
        <Header></Header>
        <Outlet></Outlet>
        <Footer></Footer>
    </div>
  )
}

export default Root