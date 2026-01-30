import { Routes, Route } from "react-router-dom";
import { RestaurantsListings } from "./pages/RestaurantsListings";
import { RestaurantDetails } from "./pages/RestaurantDetails";
import { Layout } from "./components/Layout";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<RestaurantsListings />} />
        <Route path="/restaurant_details/:id" element={<RestaurantDetails />} />
      </Route>
    </Routes>
  );
}

export default App;
