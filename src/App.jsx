import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Validation from './Components/Validation'
import TodoList from './Components/TodoList'
import Dynamicbtn from "./Components/Dynamicbtn"
import ParentProps from './Components/ParentProps'
import ThemeContext from './ThemeChanger/ThemeTranslate'
import NavBar from './ThemeChanger/NavBar'
import MainContent from './ThemeChanger/MainContent'
import ThemeTranslate from './ThemeChanger/ThemeTranslate'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <Validation/> */}
      {/* <TodoList/> */}
      {/* <Dynamicbtn/> */}
      {/* <ParentProps/> */}
      <ThemeTranslate/>


      
    </>
  )
}

export default App
