function Search({restArr,setAllRestaurantArr}){

    function handleInput(searchedText){
        setAllRestaurantArr(restArr.filter((restaurant)=>restaurant.info.name.toLowerCase().includes(searchedText.toLowerCase())))
    }

    return(
        <div>
            <input className='border rounded-2xl text-center p-1' onChange={(e)=>handleInput(e.target.value)} type="text" placeholder="Search Here" />
        </div>
    )
}
export default Search;