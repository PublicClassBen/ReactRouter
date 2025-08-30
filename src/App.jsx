import './App.css'
import { BrowserRouter, Routes, Route} from 'react-router-dom'
import HomePage from './Pages/Homepage'
import ContentPage from './Pages/ContenPage'
import { OBJECTS } from './data'
function App() {


  return (
    <BrowserRouter>
      <main>
        <Routes>
          <Route path='/' element={<HomePage title={'Welcome to the Cosmic Encyclopedia'} body={'Explore the beauty and mystery of our cosmos — from the rocky surfaces of Mars and Venus to the star-forming clouds of the Orion Nebula and the vast spiral arms of the Andromeda Galaxy. Here, you’ll find fascinating facts, breathtaking images, and insights into the planets, stars, and galaxies that shape our univere. Begin your journey of discovery and see how our place in space connects to a much bigger story.'}/>}/>
          <Route path='/:id' element={<ContentPage data={OBJECTS}/>}/>
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
