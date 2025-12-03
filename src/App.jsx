
import { Routes, Route, Link } from 'react-router-dom'
import Home from './Components/Home'
import Paragraph from './Components/Paragraph'
import Title from './Components/Title'
import ManyComponets from './Components/ManyComponets'


function App() {
  
  return (
    <div className='justify-center'>
      
      <Home/>
      <Paragraph/>
      <Title/>
      <ManyComponets/>
    </div>
  )
}

export default App
