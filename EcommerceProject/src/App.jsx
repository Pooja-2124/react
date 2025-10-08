import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import Checkout from './pages/checkout/Checkout.jsx'
import Orders from './pages/Orders.jsx'
import Tracking from './pages/Tracking.jsx'
import PageNotFound from './pages/PageNotFound.jsx'
import './App.css'


function App() {
  return (
    <>
    <Routes>
      <Route index element={<HomePage/>}/>
       <Route path='checkout' element={<Checkout/>}/>
        <Route path='orders' element={<Orders/>}/>
        <Route path='tracking' element={<Tracking/>}/>
        <Route path='*' element={<PageNotFound />} />
    </Routes>
    </>
  )
}

export default App
