import { Routes, Route } from 'react-router-dom'
// import Home from './pages/Home'
import TodoPage from './pages/Todo'
import { TodoFormPage } from './pages/TodoFormPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<TodoPage />} />
      <Route path="/add-todos" element={<TodoFormPage />} />
      <Route path="/edit-todos/:id" element={<TodoFormPage />} />
    </Routes>
  )
}

export default App
