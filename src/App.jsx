import { createBrowserRouter } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import Recipes from './pages/Recipes'
import Recipe from './pages/Recipe'
import About from './pages/About'
import PrepTime from './filters/prep'
import CookTime from './filters/CookTime'
import Search from './search/Search'
import FilterPrep from './components/FilterPrap'

const App = () => {

  const routes = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout/>,
      children : [
        {
          index: true,
          element: <Home/>
        },
        {
          path: "/about",
          element: <About/>
        },
        {
          path: "/recipes",
          element: <Recipes/>
        },
        {
          path: "/recipes/:id",
          element: <Recipe/>
        },
      ]
    }
  ])

  return (
    <div>
      <PrepTime/>
      <CookTime/>
      <Search/>
      <FilterPrep/>
    </div>
  )
}

export default App