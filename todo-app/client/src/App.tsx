import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import TodoV1 from './pages/TodoV1'
import TodoV2 from './pages/TodoV2'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/v1/todo" replace />} />
        <Route path="/v1/todo" element={<TodoV1 />} />
        <Route path="/v2/todo" element={<TodoV2 />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
