import './App.css'
import { BrowserRouter, Routes, Route} from 'react-router-dom'
import HomePage from './Pages/Homepage'
import ContentPage from './Pages/ContenPage'
function App() {


  return (
    <BrowserRouter>
      <main>
        <Routes>
          <Route path='/' element={<HomePage title={'Welcome to the Cosmic Encyclopedia'} body={'Explore the beauty and mystery of our cosmos — from the rocky surfaces of Mars and Venus to the star-forming clouds of the Orion Nebula and the vast spiral arms of the Andromeda Galaxy. Here, you’ll find fascinating facts, breathtaking images, and insights into the planets, stars, and galaxies that shape our univere. Begin your journey of discovery and see how our place in space connects to a much bigger story.'}/>}/>
          <Route path='/Mars' element={<ContentPage title={'Mars'} body={'Mars is the fourth planet from the Sun in our solar system and is often called the “Red Planet” because of its rusty, iron-oxide surface. It is about half the size of Earth, with a thin atmosphere mostly made of carbon dioxide. Mars has cold, desert-like conditions, but it also features mountains, valleys, dry riverbeds, and the largest volcano in the solar system, Olympus Mons. Scientists are especially interested in Mars because evidence suggests it once had liquid water, raising the possibility that it may have supported life. Today, robotic rovers and orbiters study Mars, while future missions aim to send humans there.'} />}/>
          <Route path='/Venus' element={<ContentPage title={'Venus'} body={'Venus is the second planet from the Sun and is often called Earth’s “twin” because it’s similar in size, mass, and composition. However, its environment is extremely hostile: Venus has a thick atmosphere of carbon dioxide with clouds of sulfuric acid, creating a runaway greenhouse effect. This traps heat and makes it the hottest planet in the solar system, with surface temperatures hot enough to melt lead (around 900°F / 475°C).Its surface is rocky, covered with volcanoes, mountains, and vast plains, but it’s hidden beneath dense clouds. Unlike most planets, Venus rotates very slowly and in the opposite direction of most others, meaning the Sun rises in the west and sets in the east there. Despite being inhospitable, Venus is studied closely to understand climate change, planetary evolution, and how Earth-like planets can turn into extremes.'} />}/>
          <Route path='/Orion_Nebula' element={<ContentPage title={'Orion Nebula'} body={'The Orion Nebula is a giant cloud of gas and dust located in the constellation Orion, about 1,300–1,500 light-years from Earth. It’s one of the brightest nebulae in the night sky and can even be seen with the naked eye as the “fuzzy” star in Orion’s sword. The nebula is a stellar nursery, meaning it’s an active region where new stars are being born. Within it are huge clouds of hydrogen gas that collapse under gravity to form young stars and planetary systems. The Orion Nebula is part of a larger structure called the Orion Molecular Cloud Complex, which also contains other star-forming regions. Because it’s so close and bright, astronomers study the Orion Nebula to learn about how stars and planets form, making it one of the most important and photographed objects in the sky.'}/>}/>
          <Route path='/Andromeda_Galaxy' element={<ContentPage title={'Andromeda Galaxy'} body={'The Andromeda Galaxy (also known as M31) is the closest large spiral galaxy to the Milky Way, about 2.5 million light-years away. It’s a massive system of stars, dust, and gas, containing hundreds of billions of stars—even more than our own galaxy. Andromeda is similar in structure to the Milky Way, with sweeping spiral arms and a bright central core. It’s visible to the naked eye from Earth as a faint, smudgy patch in dark skies, making it the most distant object humans can see without a telescope. Astronomers predict that the Andromeda Galaxy and the Milky Way will collide in about 4 billion years, eventually merging into a single, larger elliptical galaxy.'}/>}/>
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
