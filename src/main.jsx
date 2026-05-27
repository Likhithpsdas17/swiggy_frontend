// ----------- 1st Way ----------------------------

// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   <BrowserRouter>
//     <App />
//   </BrowserRouter>,
// )



// ----------- 2nd Way ----------------------------

import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Offer from './components/Offer.jsx';
import Help from './components/Help.jsx';
import Signup from './components/Signup.jsx';
import Body from './components/Body.jsx';
import Error from './components/Erorr.jsx';
import RestaurantDetails from './components/RestaurantDetails.jsx';
import Timer from './components/Timer.jsx';
import Cart from './components/Cart.jsx';
import Login from "./components/Login.jsx";

const appRouter = createBrowserRouter([
    {
        path:"/",
        element: <App />,
        errorElement: <Error />,
        children: [
            {
                path:"/",
                element: <Body />
            },
            {
                path:"/offers",
                element: <Offer />
            },
            {
                path:"/help",
                element: <Help />
            },
            {
                path:"/signup",
                element: <Signup />
            },
            {
                path: "/login",
                element: <Login />
            },
            {
                path:"/restaurant/:id",
                element:<RestaurantDetails />
            },
            {
                path:"/clock",
                element:<Timer />
            },
            {
                path:"/cart",
                element:<Cart />
            },
        ]
    },
    
])
createRoot(document.getElementById('root')).render(
    <RouterProvider router={appRouter}></RouterProvider>
)
