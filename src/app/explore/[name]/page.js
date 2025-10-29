



'use client'
import { useState, useEffect } from "react";
import { useParams, useSearchParams } from "next/navigation";
import CustomerHeader from "@/_components/CustomerHeader";
import RestaurantFooter from "@/_components/RestaurantFooter";

const Page = (props) => {
  const params = useParams(); // hook for dynamic params
  const searchParams = useSearchParams(); // hook for query params

  const name = params.name; // [name] from route
  const id = searchParams.get("id"); // ?id=...

  const [restaurantDetails, setRestaurantDetails] = useState({});
  const [foodItems, setFoodItems] = useState([]);
  const [cartData, setCartData] = useState();
  const [removeCartData,setRemoveCartData]=useState()
    const [cartStorage, setCartStorage] = useState();
     const [cartIds, setCartIds] = useState()


  // Load cart from localStorage
  // useEffect(() => {
  //   if (typeof window !== "undefined") {
  //     const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
  //     setCartData(storedCart);
  //   }
  // }, []);

  

  // Load restaurant details
  useEffect(() => {
    
 
    loadRestaurantDetails();
    setCartStorage(JSON.parse(localStorage.getItem('cart')))


    setCartIds(cartStorage?() => cartStorage.map((cartItem) => {
        return cartItem._id
    }):[])

  }, []);
  const loadRestaurantDetails = async () => {
      let response = await fetch(`http://localhost:3000/api/customer/${id}`);
      response = await response.json();
      if (response.success) {
        setRestaurantDetails(response.details);
        setFoodItems(response.foodItem);
      }
    };

  // const addToCart = (item) => {
  //   const updatedCart = [...cartData, item];
  //   setCartData(updatedCart);
  //   localStorage.setItem("cart", JSON.stringify(updatedCart));
  // };

const addToCart = (item) => {

   let localCartIds=cartIds;
        localCartIds.push(item._id);
        setCartIds(localCartIds)
        setCartData(item)
        setRemoveCartData();

  
  }

  

  // const updatedCart = [...cartData, item];
  // setCartData(updatedCart);
  // localStorage.setItem("cart", JSON.stringify(updatedCart));


  return (
    <div>
      <CustomerHeader cartData={cartData} />
      <div className="restaurant-page-banner">
        <h1>{decodeURI(name)}</h1>
      </div>
      <div className="details-wrapper">
        <h3>City: {restaurantDetails?.city}</h3>
        <h3>Address: {restaurantDetails?.address}</h3>
        <h3>Contact: {restaurantDetails?.contact}</h3>
        <h3>Email: {restaurantDetails?.email}</h3>
      </div>
      <div className="fooditem-wrapper">
        {foodItems?.length > 0 ? (
          foodItems.map((item) => (
            <div key={item._id} className="list-item">
              <img style={{ width: 100 }} src={item.img_path} />
              <div>
                <div>{item.name}</div>
                <div>{item.price}</div>
                <div className="description">{item.description}</div>
               {cartData.some((i) => i._id?.toString() === item._id?.toString()) ? (
  <button onClick={() => removeFromCart(item._id)}>Remove from cart</button>
) : (
  <button onClick={() => addToCart(item)}>Add to cart</button>
)}
              </div>
            </div>
          ))
        ) : (
          <h1>No Food Items for this Restaurant</h1>
        )}
      </div>
      <RestaurantFooter />
    </div>
  );
};

export default Page;
