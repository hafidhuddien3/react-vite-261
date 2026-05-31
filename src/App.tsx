import { Routes, Route } from 'react-router-dom'
// import Home from './pages/Home'
import TodoPage from './pages/Todo'
import { AddTodoPage } from './pages/AddTodo'
// import About from './pages/About'

function App() {
  return (
    <Routes>
      <Route path="/" element={<TodoPage />} />
      <Route path="/add-todos" element={<AddTodoPage />} />
      {/* <Route path="/about" element={<About />} /> */}
    </Routes>
  )
}

export default App
