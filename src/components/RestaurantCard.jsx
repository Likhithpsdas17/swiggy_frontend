import { Link } from "react-router-dom";

function RestaurantCard({ restaurant }) {

    return (

        <Link to={`/restaurant/${restaurant.info.id}`}>
            <div className="shadow-lg p-4 rounded-xl">
                <img
                    className="w-full h-48 rounded-xl object-cover"
                    src={"https://media-assets.swiggy.com/swiggy/image/upload/" + restaurant.info.cloudinaryImageId} alt={restaurant.info.name}
                />
                <h1 className="font-bold text-xl mt-3">{restaurant.info.name}</h1>
                <div className="flex items-center mt-2">
                    <span className="font-bold">
                        ⭐ {restaurant.info.avgRating}
                    </span>
                    <span className="mx-3 font-bold">
                        {restaurant.info.sla.slaString}
                    </span>
                </div>
                <p className="text-gray-600 mt-1">
                    {restaurant.info.cuisines.join(", ")}
                </p>
                <p className="text-gray-500">
                    {restaurant.info.areaName}
                </p>
            </div>
        </Link>
    )
}
export default RestaurantCard;