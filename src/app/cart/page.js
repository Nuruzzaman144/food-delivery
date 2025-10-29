// // "use client";
// // import CustomerHeader from "@/_components/CustomerHeader";
// // import RestaurantFooter from "@/_components/RestaurantFooter";
// // import React, { useEffect, useState } from "react";
// // import { DELIVERY_CHARGE, TAX } from "../lib/constant";
// // import { useRouter } from "next/navigation";

// // const Page = () => {
// //   const [cartStorage, setCartStorage] = useState([]);
// //   const [remove,SetRemove]=useState([])

// //   const [total ,setTotal]=useState(0)
// //   const router=useRouter();

// //   useEffect(() => {
// //     const store = JSON.parse(localStorage.getItem("cart")) || [];
// //     setCartStorage(store);

// //     const sum = store.reduce((acc, item) => acc + item.price, 0);
// //   setTotal(sum);

// //   }, []);

// //   const removeFromCart = (id) => {
// //   const updatedCart = cartStorage.filter(item => item._id !== id);
// //   setCartStorage(updatedCart); // update state
// //   localStorage.setItem("cart", JSON.stringify(updatedCart)); // update localStorage

// //   // recalculate total
// //   const sum = updatedCart?.reduce((acc, item) => acc + item.price, 0);
// //   setTotal(sum);
// // };

// // // useEffect(() => {
// // //     const store = JSON.parse(localStorage.getItem("cart")) || [];
// // //     setCartStorage(store);

// // //     const sum = store.reduce((acc, item) => acc + Number(item.price), 0);
// // //     setTotal(sum);
// // // }, []);

// // // const removeFromCart = (id) => {
// // //     const updatedCart = cartStorage.filter(item => item._id !== id);
// // //     setCartStorage(updatedCart);
// // //     localStorage.setItem("cart", JSON.stringify(updatedCart));

// // //     const sum = updatedCart.reduce((acc, item) => acc + Number(item.price), 0);
// // //     setTotal(sum);
// // // };

// //   const orderNow=()=>{
// //    if(JSON.parse(localStorage.getItem("user"))){
// //      router.push("/order")
// //    }else{
// //      router.push("/user-auth?order=true")
// //    }

// //   }

// //   console.log(total);
// //   return (
// //     <div>
// //       <CustomerHeader />

// //       <div className="fooditem-wrapper">
// //         {cartStorage.length > 0 ? (
// //           cartStorage.map((item, i) => (
// //             <div key={i} className="list-item">
// //               <div className="list-item-block1">
// //                 <img style={{ width: "100px" }} src={item.img_path} />
// //               </div>
// //               <div className="list-item-block2">
// //                 <div>{item.name}</div>

// //                 <div className="description">{item.description}</div>
// //                 {
// //                   <button onClick={() => removeFromCart(item._id)}>
// //                     Remove from cart
// //                   </button>
// //                 }
// //               </div>

// //                <div className="list-item-block1" >Price :{item.price}</div>
// //             </div>
// //           ))
// //         ) : (
// //           <h1>No food ordered in your cart</h1>
// //         )}
// //       </div>
// //       <div className="total-wrapper">
// //         <div className="block1">
// //             <div className="row">
// //             <span>Food charges :</span>
// //             <span>{total}</span>

// //         </div>
// //         <div className="row">
// //             <span>Tax:</span>
// //             <span>{total*TAX/100}</span>

// //         </div>
// //         <div className="row">
// //             <span>Total Delivery Charge :</span>
// //             <span>{DELIVERY_CHARGE}</span>

// //         </div>
// //         <div className="row">
// //             <span>Total Amount: </span>
// //             <span>{total+DELIVERY_CHARGE+(total*TAX/100)}</span>

// //         </div>

// //         </div>
// //         <div className="block2">
// //             <button onClick={orderNow}>Order Now</button>
// //         </div>

// //       </div>

// //       <RestaurantFooter />
// //     </div>
// //   );
// // };

// // export default Page;



"use client";
import CustomerHeader from "@/_components/CustomerHeader";
import RestaurantFooter from "@/_components/RestaurantFooter";
import React, { useEffect, useState } from "react";
import { DELIVERY_CHARGE, TAX } from "../lib/constant";
import { useRouter } from "next/navigation";

const Page = () => {
  const [cartStorage, setCartStorage] = useState([]);
  const [total, setTotal] = useState(0);
  const router = useRouter();

  // Load cart from localStorage and calculate total
  useEffect(() => {
    const store = JSON.parse(localStorage.getItem("cart")) || [];

    // Flatten any nested arrays
    const flatCart = store
      .flat(Infinity)
      .filter((item) => item && item.price != null);

    setCartStorage(flatCart);

    // Calculate total
    const sum = flatCart.reduce((acc, item) => acc + Number(item.price), 0);
    setTotal(sum);
  }, []);

  // Remove item from cart
  const removeFromCart = (id) => {
    const updatedCart = cartStorage.filter((item) => item._id !== id);
    setCartStorage(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));

    // Recalculate total
    const sum = updatedCart.reduce((acc, item) => acc + Number(item.price), 0);
    setTotal(sum);
    setCartStorage(localStorage.removeItem("cart"))
  };

  // Order now handler
  const orderNow = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      router.push("/order");
    } else {
      router.push("/user-auth?order=true");
    }
  };

  return (
    <div>
      <CustomerHeader />

      {/* Cart Items */}
      <div className="fooditem-wrapper">
        {cartStorage.length > 0 ? (
          cartStorage.map((item, i) => (
            <div className="list-item" key={i}>
              <div className="list-item-block1">
                <img style={{ width: 100 }} src={item.img_path} />
              </div>
              <div className="list-item-block2">
                <div>{item.name}</div>
                <div className="description">{item.description}</div>
                <button onClick={() => removeFromCart(item._id)}>
                  Remove From Cart
                </button>  
              </div>
              <div className="list-item-block3">Price: {item.price}</div>
            </div>
          ))
        ) : (
          <h1>No Food Items in your cart</h1>
        )}
      </div>

      {/* Totals */}
      <div className="total-wrapper">
        <div className="block1">
          <div className="row">
            <span>Food Charges: </span>
            <span>{total}</span>
          </div>
          <div className="row">
            <span>Tax: </span>
            <span>{(total * TAX) / 100}</span>
          </div>
          <div className="row">
            <span>Delivery Charges: </span>
            <span>{DELIVERY_CHARGE}</span>
          </div>
          <div className="row">
            <span>Total Amount: </span>
            <span>{total + DELIVERY_CHARGE + (total * TAX) / 100}</span>
          </div>
        </div>
        <div className="block2">
          <button onClick={orderNow}>Order Now</button>
        </div>
      </div>

      <RestaurantFooter />
    </div>
  );
};

export default Page;


