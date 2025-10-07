import React from 'react'
import Navbar from './Navbar'
import Filter from './Filter'
import Hero from './Hero'
import Footer from './Footer'
export default function Home() {
  return (
    <div>
         <Navbar></Navbar>
         <Filter></Filter>
         <Hero></Hero>
         <Footer></Footer>
    </div>
  )
}
