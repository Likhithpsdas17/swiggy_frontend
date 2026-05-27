import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { addItem } from '../utils/cartSlice'

function RestaurantDetails() {
  const { id } = useParams();
  const [foodItemDetails, setFoodItemDetails] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    async function calling() {
      try {
        const API = `/api/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.97530&lng=77.59100&restaurantId=${id}&catalog_qa=undefined&submitAction=ENTER`;
        
        const resp = await axios.get(API);

        console.log("RAW RESPONSE:", resp.data);
        console.log("STATUS:", resp.status);

        const regularCards =
          resp?.data?.data?.cards
            ?.find((item) => item?.groupedCard)
            ?.groupedCard?.cardGroupMap?.REGULAR?.cards || [];

        const allItems = [];
        regularCards.forEach((card) => {
          const cardData = card?.card?.card;
          if (cardData?.itemCards) allItems.push(...cardData.itemCards);
          if (cardData?.categories) {
            cardData.categories.forEach((cat) => {
              if (cat?.itemCards) allItems.push(...cat.itemCards);
            });
          }
        });

        console.log("allItems:", allItems);
        setFoodItemDetails(allItems);

      } catch (err) {
        console.log("ERROR:", err.message);
      }
    }
    calling();
  }, [id]);

  function handleAddItem(foodItem) {
    dispatch(addItem(foodItem));
  }

  return (
    <div>
      <h1 className='text-center font-bold text-2xl my-6'>
        List of items available at restaurant
      </h1>
      {foodItemDetails.length === 0 && (
        <p className="text-center text-gray-500">Loading menu or no items found...</p>
      )}
      {Array.isArray(foodItemDetails) &&
        foodItemDetails.map((foodItem) => (
          <div
            key={foodItem.card.info.id}
            className="flex w-3/4 mx-auto mb-10 border-b-2 p-4 justify-between"
          >
            <div className="flex flex-col w-3/4">
              <h1 className="font-bold text-lg">{foodItem.card.info.name}</h1>
              <h1 className="my-2">
                ₹ {(foodItem.card.info.price || foodItem.card.info.defaultPrice) / 100}
              </h1>
              <h1 className="text-gray-500">{foodItem.card.info.category}</h1>
            </div>
            <div className="relative">
              <img
                className="w-52 h-44 rounded-md border shadow-lg border-gray-100 object-cover"
                src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/${foodItem.card.info.imageId}`}
                alt={foodItem.card.info.name}
              />
              <button
                className="absolute bottom-2 left-1/2 -translate-x-1/2 border bg-green-400 px-4 py-1 rounded-md font-bold"
                onClick={() => handleAddItem(foodItem)}
              >
                Add +
              </button>
            </div>
          </div>
        ))}
    </div>
  );
}

export default RestaurantDetails;