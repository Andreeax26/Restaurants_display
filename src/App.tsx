import { Routes, Route } from "react-router-dom";
import { RestaurantsListings } from './pages/RestaurantsListings';
import { RestaurantDetails } from './pages/RestaurantDetails';

function App() {

  return (
    <>
     <Routes>
        <Route path="/" element={<RestaurantsListings/>} />
        <Route path="/restaurant_details/:id" element={<RestaurantDetails/>} />
      </Routes>
    </>
  )
}

export default App
