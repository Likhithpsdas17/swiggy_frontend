import { useEffect, useState } from "react";
import RestaurantCard from "./RestaurantCard";
import ApiCalling from "./ApiCalling";
import Search from "./Search";

function Body() {
    const restArr = ApiCalling();
    const [allRestaurantArr, setAllRestaurantArr] = useState([]);
    const [isClicked1, setIsClicked1] = useState(false);
    const [isClicked2, setIsClicked2] = useState(false);

    useEffect(() => {
        if (Array.isArray(restArr)) {
            setAllRestaurantArr(restArr);
        }
    }, [restArr]);

    function filterTopRatedRestaurant() {
        const filteredArr = allRestaurantArr.filter((restaurant) => Number(restaurant.info.avgRating) > 4.3);
        setAllRestaurantArr(filteredArr);
        setIsClicked1(true);
        setIsClicked2(false);
    }

    function resetFilter() {
        setAllRestaurantArr(restArr);
        setIsClicked2(true);
        setIsClicked1(false);
    }

    return (
        <>
            <div>
                <h1 className='font-bold text-2xl ml-10 mt-4 mb-3'>
                    Restaurants with online food delivery in Bangalore
                </h1>
                <button onClick={filterTopRatedRestaurant} className={isClicked1? 'bg-green-500 border rounded-xl p-2 mt-3 ml-20' : 'border rounded-xl p-2 mt-3 ml-20'} >
                    Rating 4.3+
                </button>
                <button onClick={resetFilter} className={isClicked2? 'bg-green-500 border rounded-xl p-2 mt-3 ml-20' : 'border rounded-xl p-2 mt-3 ml-20'} >
                    Reset
                </button>
            </div>
            <div className='mx-10 mt-5 '>
                <Search restArr={restArr} setAllRestaurantArr={setAllRestaurantArr} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 w-11/12 mx-auto mt-6">
                {
                    Array.isArray(allRestaurantArr) &&
                    allRestaurantArr.map((restaurant) => (
                        <RestaurantCard
                            key={restaurant.info.id}
                            restaurant={restaurant}
                        />
                    ))
                }
            </div>
        </>
    )
}

export default Body;