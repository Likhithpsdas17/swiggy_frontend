import { useEffect, useState } from "react";
import axios from "axios";

function ApiCalling() {

    const [allRestaurantArr, setAllRestaurantArr] = useState([]);

    useEffect(() => {

        async function calling() {

            try {

                const API = "/api/dapi/restaurants/list/v5?lat=12.97530&lng=77.59100&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING";
                const resp = await axios.get(API);

                const restaurants =
                    resp?.data?.data?.cards?.find(
                    (item) => item?.card?.card?.gridElements?.infoWithStyle?.restaurants
                    )?.card?.card?.gridElements?.infoWithStyle?.restaurants || [];

                setAllRestaurantArr(restaurants);

            } catch (err) {

                console.log(err);

            }
        }

        calling();

    }, []);

    return allRestaurantArr;
}

export default ApiCalling;