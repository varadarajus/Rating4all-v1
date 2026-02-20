import { Routes, Route } from "react-router-dom";
import Homepage from "./components/Homepage";
import AddEntity from "./components/AddEntity";
import Admin from "./components/Admin";
import Adminaddcategory from "./components/Adminaddcategory";
import Adminaddsubcategory from "./components/Adminaddsubcategory";
import Categories from "./components/Categories";
import Displayentities from "./components/Displayentities";
import Entitydetails from "./components/Entitydetails";
import Loginpage from "./components/Loginpage";
import Registration from "./components/Registration";
import Profile from "./components/Profile";
import GetLocation from "./components/GetLocation";
import GigworkersDetails from "./components/GigworkersDetails";
import AddItemsToEntity from "./components/AddItemsToEntity";
import ItemstoOrder from "./components/ItemstoOrder";
import CartItems from "./components/CartItems";
import MapView from "./components/MapView";
import Getservices from "./components/Getservices";

function App() {
  return (
    <div
  
>

      <Routes>
        <Route exact path="/getservices" element={<Getservices/>}/>
        <Route exact path="/" element={<Homepage />} />
        <Route exact path="/getlocation" element={<GetLocation />} />
        <Route exact path="/mapview" element={<MapView />} />
         <Route exact path="/add-items-to-entity/:entity_id" element={<AddItemsToEntity />} /> 
         <Route exact path="/orders_items/:entity_id" element={<ItemstoOrder />} />
          <Route exact path="/cart/:user_id" element={<CartItems />} />
        <Route exact path="/add-entity" element={<AddEntity />} />
        <Route exact path="/adminrating4all" element={<Admin />} />
        <Route exact path="/admin/add-category" element={<Adminaddcategory />} />
        <Route exact path="/admin/add-subcategory/:categoryName" element={<Adminaddsubcategory />} />
        <Route exact path="/categories" element={<Categories />} />
        <Route exact path="/:subcategoryName/" element={<Displayentities />} />
        <Route exact path="/:subcategoryName/:entityName" element={<Entitydetails />} />
        <Route exact path="/login" element={<Loginpage />} />
        <Route exact path="/register" element={<Registration />} />
        <Route exact path="/profile" element={<Profile />} />
        <Route exact path="/gigworkersdetails" element={<GigworkersDetails />} />

      </Routes>
    </div>
  );
}

export default App;
