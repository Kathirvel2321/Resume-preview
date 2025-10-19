import React from "react"
import { BrowserRouter as Router, Route, Routes} from "react-router-dom"
import Home from "./assets/pages/Home"
import Customization from "./assets/pages/Customization"


function App() {


  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/customization" element={<Customization />}></Route>
      </Routes>
    </Router>
    </>
  )
}

export default App
