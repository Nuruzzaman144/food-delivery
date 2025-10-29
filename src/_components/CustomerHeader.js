// "use client";

// import Link from "next/link";
// import React, { useEffect, useState } from "react";

// const CustomerHeader = (props) => {
//   const cartStorage = JSON.parse(localStorage.getItem("cart"));
//   const [cartNumber, setCartNumber] = useState(cartStorage?.length);
//   const [cartItem, setCartItem] = useState(cartStorage);

//   useEffect(() => {
//     if (props.cardData) {
//       console.log(props);
//       if (cartNumber) {
//         if (cartItem[0].resto_id != props.cardData.resto_id) {
//           localStorage.removeItem("cart");
//           setCartNumber(1);
//           setCartItem([props.cardData]);
//           localStorage.setItem("cart", JSON.stringify([props.cardData]));
//         } else {
//           let localCartitem = cartItem;
//           localCartitem.push(JSON.parse(JSON.stringify(props.cardData)));
//           setCartItem(localCartitem);
//           setCartNumber(cartNumber + 1);
//           localStorage.setItem("cart", JSON.stringify(localCartitem));
//         }
//       } else {
//         setCartNumber(1);
//         setCartItem([props.cardData]);
//         localStorage.setItem("cart", JSON.stringify([props.cardData]));
//       }
//     }
//   }, [props.cardData]);
//   useEffect(()=>{
//     if(props.removeCartData){
//       let localCartItem=cartItem.filter((item)=>{
//         return item._id==props.removeCartData;

//       })
//       setCartItem(localCartItem);
//       setCartNumber(cartNumber -1);
//       localStorage.setItem("cart",JSON.stringify(localCartItem));
//       if(localCartItem.length == 0){
//         localStorage.removeItem("cart")
//       }

//     }
//   },[props.removeCartData])

//   return (
//     <div className="header-wrapper">
//       <div className="logo">
//         <img
//           src="https://images.rawpixel.com/image_png_social_square/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTA4L3Jhd3BpeGVsX29mZmljZV8xMF8zZF9jaGFyYWN0ZXJfaWxsdXN0cmF0aW9uX2lzb2xhdGVkX2luX3doaXRlX19mN2VkNTQxOC0xNzY0LTRlMDAtOTIxMy02NGJkZWM4MTA0ZWIucG5n.png"
//           style={{ width: "100px" }}
//         />
//       </div>
//       <ul>
//         <li>
//           <Link href="/">Home</Link>{" "}
//         </li>
//         <li>
//           <Link href="/">Login</Link>{" "}
//         </li>
//         <li>
//           <Link href="/">SignUp</Link>{" "}
//         </li>
//         <li>
//           <Link href="/">Cart({cartNumber ? cartNumber : 0})</Link>{" "}
//         </li>
//         <li>
//           <Link href="/">Add Restaurant</Link>{" "}
//         </li>
//       </ul>
//     </div>
//   );
// };

// export default CustomerHeader;



// "use client";

// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import React, { useEffect, useState } from "react";

// const CustomerHeader = ({ cardData },props) => {
//   const [cartNumber, setCartNumber] = useState(0);
//   const [user ,setUser]=useState(null);
//   const router=useRouter();



//   // Update cart number whenever cardData changes
//   useEffect(() => {


//     if (cardData && Array.isArray(cardData)) {
//       setCartNumber(cardData.length);
//     } else {
//       // fallback: read from localStorage
//       const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
//       setCartNumber(storedCart.length);
//     }
// const userStorage=JSON.parse(localStorage.getItem("user"))?.result

// setUser(userStorage);
    
//   }, [props.removeCartData]);


//   const logout=()=>{
//     localStorage.removeItem("user");
//     router.push("/user-auth")
  
//   }
//   useEffect(()=>{
//     setUser([]);
//     setCartNumber(0);
//     localStorage.removeItem("cart")
//   },[props.removeCartData])

//   return (
//     <div className="header-wrapper">
//       <div className="logo">
//         <img
//           src="https://png.pngtree.com/png-clipart/20200727/original/pngtree-pin-food-delivery-map-location-delivery-logo-concept-png-image_5137624.jpg"
//           alt="Logo"
//           style={{ width: "100px" }}
//         />
//       </div>

//       <ul>
//         <li>
//           <Link href="/">Home</Link>
//         </li>
//        {
//         user ? 
//         <>
//         <li>
//           <Link href="/">{user?.name}</Link>
//         </li>
//         <li><button onClick={logout} >Logout</button></li>
//         </>                    
       
//         :
//         <>
//         <li>
//           <Link href="/">Log in</Link>
//         </li>
       
//         <li>
//           <Link href="/user-auth">Sign up</Link>
//         </li>
//         </>
//        }
//         <li>
//           <Link href={cartNumber ? "/cart" :"#"}>Cart({cartNumber})</Link>
//         </li>
//         <li>
//           <Link href="/">Add Restaurant</Link>
//         </li>
//       </ul>
//     </div>
//   );
// };

// export default CustomerHeader;




'use client'
import Link from "next/link"
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const CustomerHeader = (props) => {

    const [user, setUser] = useState(null);
    const [cartNumber, setCartNumber] = useState(0);
    const [cartItem, setCartItem] = useState([]);
    const router = useRouter();

    // Load user and cart from localStorage (client-only)
    useEffect(() => {
        const userStorage = JSON.parse(localStorage.getItem('user') || 'null');
        setUser(userStorage?.result || null);

        const cartStorage = JSON.parse(localStorage.getItem('cart') || '[]');
        setCartItem(cartStorage);
        setCartNumber(cartStorage.length);
    }, []);

    // Add / update cart
    useEffect(() => {
        if (!props.cartData) return;

        if (cartItem.length > 0 && cartItem[0].resto_id !== props.cartData.resto_id) {
            // Different restaurant -> reset cart
            const newCart = [props.cartData];
            setCartItem(newCart);
            setCartNumber(1);
            localStorage.setItem('cart', JSON.stringify(newCart));
        } else {
            // Same restaurant -> append item
            const newCart = [...cartItem, props.cartData];
            setCartItem(newCart);
            setCartNumber(newCart.length);
            localStorage.setItem('cart', JSON.stringify(newCart));
        }
    }, [props.cartData]);

    // Remove item from cart
    useEffect(() => {
        if (!props.removeCartData) return;

        const newCart = cartItem.filter(item => item._id !== props.removeCartData);
        setCartItem(newCart);
        setCartNumber(newCart.length);

        if (newCart.length === 0) {
            localStorage.removeItem('cart');
        } else {
            localStorage.setItem('cart', JSON.stringify(newCart));
        }
    }, [props.removeCartData]);

    // Logout function
    const logout = () => {
        localStorage.removeItem('user');
        localStorage.removeItem('cart');
        setUser(null);
        setCartItem([]);
        setCartNumber(0);
        router.push('/user-auth');
    }

    return (
        <div className="header-wrapper">
            <div className="logo">
                <img style={{ width: 100 }} src="https://s.tmimgcdn.com/scr/1200x627/242400/food-delivery-custom-design-logo-template_242462-original.png" />
            </div>
            <ul>
                <li><Link href="/" >Home</Link></li>
                {user ? (
                    <>
                        <li><Link href="/myprofile" >{user?.name}</Link></li>
                        <li><button onClick={logout}>Logout</button></li>
                    </>
                ) : (
                    <>
                        <li><Link href="/" >Login</Link></li>
                        <li><Link href="/user-auth" >SignUp</Link></li>
                    </>
                )}
                <li><Link href={cartNumber ? "/cart" : "#"} >Cart({cartNumber})</Link></li>
                <li><Link href="/" >Add Restaurant</Link></li>
                <li><Link href="/deliverypartner" >Delivery Partner</Link></li>
            </ul>
        </div>
    )
}

export default CustomerHeader;
