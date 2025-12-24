
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import HomePage from './components/HomePage'
import Header from './components/Header'
import RangeInput from './components/RangeInput'

function App() {

  return (
    <div className="flex flex-col min-h-screen">
      <BrowserRouter>
            <Header/>

          <Routes>
            <Route path='/' element={<HomePage />} />
            <Route path='/rangeinput' element={<RangeInput />} />
          </Routes>
     
      </BrowserRouter>
      <Footer/>
    </div>
  )
}

export default App
