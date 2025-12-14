import React from 'react'
import Hero from './Hero'
import Explore from './Explore'
import Feature from './Feature'
import Sales from './Sales'
import New from './New'
import Crypto from './Crypto'
import Market from './Market'
import WhyChoose from './WhyChoose'
import What from './What'
import CarRevolutionNews from './Renovation'
import { Ready } from './Ready'
import { Footer } from './Footer'
import Nav from './Nav'





export const LnadingPage = () => {
  return (
    <div>
        <Nav/>
      <Hero/>
      <Explore/>
      <Feature/>
      <Sales/>
      <New/>
      <Crypto/>
      <Market/>
      <WhyChoose/>
      <What/>
      <CarRevolutionNews/>
      <Ready/>
        <Footer/>
    </div>
  )
}
