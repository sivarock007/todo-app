import { useState } from 'react'
import './App.css'
import TodoTask from './TodoTask'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <TodoTask />
    </>
  )
}

export default App
