"use client";
import React, { useState ,useEffect} from 'react'
import Link from 'next/link';
import { useRouter ,usePathname} from 'next/navigation';


function RestaurantHeader() {
    

    const[detail,setDetails]=useState();
    const router=useRouter();
    const pathName=usePathname();
    


     useEffect(()=>{
        let data =localStorage.getItem("restaurantUser");

        if(!data){
            router.push("/restaurant");
        }else if(data && pathName == "/restaurant"){
            router.push("/restaurant/dashboard");
        }else{

            setDetails(JSON.parse(data));
        }
    },[]);
    const logout=()=>{
        localStorage.removeItem("restaurantUser");
         router.push("/restaurant");
    }

  return (

    <div className='header-wrapper'>
        <div className='logo'>
            <img src="https://images.rawpixel.com/image_png_social_square/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTA4L3Jhd3BpeGVsX29mZmljZV8xMF8zZF9jaGFyYWN0ZXJfaWxsdXN0cmF0aW9uX2lzb2xhdGVkX2luX3doaXRlX19mN2VkNTQxOC0xNzY0LTRlMDAtOTIxMy02NGJkZWM4MTA0ZWIucG5n.png" style={{width:"100px"}}/>
        </div>


        <ul>
            <li>
                <Link href="/" >Home</Link>
            </li>
            {
                detail && detail.name ? <>
                <li><button onClick={logout} >Logout</button></li>
                <li><Link href="/" >Profile</Link></li></> :<li><Link href="/" >Login/Signup</Link></li>
             }
           
                
            
        </ul>
    </div>
  )
}

export default RestaurantHeader