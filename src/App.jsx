import React from "react"
import { BrowserRouter as Router, Route, Routes} from "react-router-dom"
import Home from "./assets/pages/Home"
import Customization from "./assets/pages/Customization"
import Finalpage from "./assets/pages/Finalpage"

function App() {


  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/customization" element={<Customization />}></Route>
        <Route path="/upload" element={< Finalpage />}> </Route>

      </Routes>
    </Router>
    </>
  )
}

export default App
