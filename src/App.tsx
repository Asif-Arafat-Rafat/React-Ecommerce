import { useState } from 'react'
import { Navbar } from './components/navbar'
import { Offer } from './components/offer'
import {Carousel} from './components/carousel'
import {MainPage} from './components/main_page'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar />
    <Carousel />
    <Offer />
    <MainPage />
    <div className="bg-black w-full h-[200vh]"></div>
    </>
  )
}

export default App
