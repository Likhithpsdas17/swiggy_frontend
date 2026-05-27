import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../utils/cartSlice";

function Cart(){

    const cartItems = useSelector((store)=>store.cart.items);
    const dispatch = useDispatch()

    function handleClearCart(){
        dispatch(clearCart())
    }

     return (
        <div>
            <h1 className='text-center font-bold text-2xl my-6'>
                List of items available at restaurant
            </h1>
            <button className="border rounded-xl px-4 py-2"onClick={()=>handleClearCart()}>Clear Cart</button>
            {
                Array.isArray(cartItems) &&
                cartItems.map((foodItem) => (
                    <div
                        key={foodItem.card.info.id}
                        className="flex w-3/4 mx-auto mb-10 border-b-2 p-4 justify-between"
                    >
                        <div className="flex flex-col w-3/4">
                            <h1 className="font-bold text-lg">
                                {foodItem.card.info.name}
                            </h1>
                            <h1 className="my-2">
                                ₹
                                {
                                    (foodItem.card.info.price ||
                                        foodItem.card.info.defaultPrice) / 100
                                }
                            </h1>

                            <h1 className="text-gray-500">
                                {foodItem.card.info.category}
                            </h1>
                        </div>

                        <div className="relative">
                            <img
                                className="w-52 h-44 rounded-md border shadow-lg border-gray-100 object-cover"
                                src={
                                    `https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/${foodItem.card.info.imageId}`
                                }
                                alt={foodItem.card.info.name}
                            />
                        </div>
                    </div>
                ))
            }
        </div>
    )
}
export default Cart;