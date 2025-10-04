import { Route, Routes, useLocation } from "react-router-dom"
import NavBar from "./components/NavBar"
import Home from "./pages/Home";
import Research from "./pages/Research";
import SinglePost from './pages/SinglePost';

const App = () => {
  const isOwnerPath = useLocation().pathname.includes("owner");
  return (
    <div>
      {!isOwnerPath && <NavBar />}
      <div className="min-h-[70vh]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/research" element={<Research />} />
          <Route path="/post/:id" element={<SinglePost />} />

        </Routes>
      </div>
    </div>
  )
}
export default App