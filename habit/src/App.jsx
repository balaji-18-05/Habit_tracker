import { Routes, Route } from 'react-router-dom';
import Dashboard from "./components/dashboard"
import Login from "./components/login"
import Signup from "./components/signup"
export default function App() {
  return (
      <Routes>
        <Route path="/" element={<Dashboard/>}></Route>
        <Route path="/login" element={<Login/>}></Route>
        <Route path="/signup" element={<Signup/>}></Route>
        <Route path="*" element={<div>404 Page Not Found</div>} />
      </Routes>
  )
} 
