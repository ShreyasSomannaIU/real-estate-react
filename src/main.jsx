import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, createBrowserRouter, RouterProvider} from 'react-router-dom'
import Card from './Components/Card.jsx'
import Contact from './Components/Contact.jsx'
import Hero from './Components/Hero.jsx'
import NotFoundPage from './Components/NotFoundPage.jsx'
import About from './Components/About.jsx'
import MostPopularPlaces from './Components/MostPopularPlaces.jsx'
import Footer from './Components/Footer.jsx'
import SignUp from './Components/SignUp.jsx'
import Login from './Components/Login.jsx'
import Extracard from './Components/Extracard.jsx'
import PropertyDetails from './Components/Details/PropertyDetails.jsx'

const router = createBrowserRouter([
  { path:'/',element:<App/>},
  { path:'/properties',element:<Card/>},
  { path:'/contact',element:<Contact/>},
  { path:'/about',element:<About/>},
  { path:'/hero',element:<Hero/>},
  { path:'/mostpopularplaces',element:<MostPopularPlaces/>},
  { path:'/footer',element:<Footer/>},
  { path:'/login',element:<Login  />},
  { path:'/signup',element:<SignUp/>},
  { path:'/Extracard',element:<Extracard/>},
  { path:'/Details',element:<PropertyDetails/>},
  { path:'*',element:<NotFoundPage/>},
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <RouterProvider router={router}/> 
    {/* <BrowserRouter>
     <App />
    </BrowserRouter> */}
  </StrictMode>,
)
