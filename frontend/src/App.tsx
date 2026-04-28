import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./components/Nav"
import Home from "./components/Home"
import Devotions from "./components/Devotions"

function App() {
  return (
    <BrowserRouter>

      {/* Always visible */}
      <Navbar />

      {/* Switch pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/devotions" element={<Devotions />} />
      </Routes>

    </BrowserRouter>
  )
}

export default App