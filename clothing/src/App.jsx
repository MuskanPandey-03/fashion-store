import React from 'react'
import Kids from "./Pages/Kids/Kids"
import "./Pages/Kids/Kids.css"
import Mens from "./Pages/Mens/Mens"
import "./Pages/Mens/Mens.css"
import Womens from "./Pages/Womens/Womens"
import "./Pages/Womens/Womens.css"
import KidsData from "./Data/KidsData/Kids"
import MensData from "./Data/MensData/Mens"
import WomensData from "./Data/WomensData/Womens"


const App = () => {
  return (
    <div>
      <div className="app-conatiner">
      <Kids kd={KidsData}/>
      <Mens md={MensData}/>
      <Womens wd={WomensData}/>
      </div>
    </div>
  )
}

export default App