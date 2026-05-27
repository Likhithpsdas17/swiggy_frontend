import React from 'react'
import Body from "./components/Body";
import Footer from "./components/Footer";
import Header from "./components/Header";
import RestaurantCard from './components/RestaurantCard';
import ApiCalling from './components/ApiCalling';
import { Outlet } from 'react-router-dom';
import { Provider } from 'react-redux';
import appStore from './utils/appStore';

function App() {
  return(
    <Provider store={appStore}>
      <div>
        <Header />
        <Outlet />
        {/* <Body /> */}
        {/* <ApiCalling /> */}
        <Footer />
      </div>
    </Provider>
  )
}
export default App;