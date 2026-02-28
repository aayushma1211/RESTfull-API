
import './App.css'
import Header from './Components/Header'
import Footer from './Components/Footer'
import Section from './Components/Section'
import Nav from './Components/Nav'
import {BrowserRouter} from 'react-router-dom'

function App() {

  return (
    
    <>
    <BrowserRouter>
      <div className="container">
        <Header/>
        <Nav/>
        <Section/>
        <Footer/>
      </div>
    </BrowserRouter>
    </>
  )
    
}

export default App
