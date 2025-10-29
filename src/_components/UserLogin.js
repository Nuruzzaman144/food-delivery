"use client"
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const UserLogin = (props) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router=useRouter()

const loginHandle= async ()=>{


    
    let response= await fetch("http://localhost:3000/api/user/login",{
            method:"POST",
            body:JSON.stringify({email,password})
        })

        response = await response.json();


        if(response.success){
            const {result} =response;

            delete result.password;
            localStorage.setItem("user",JSON.stringify({result}));
            if(props.redirect.order){

              router.push("/order")


            }else{

               router.push("/")
            }
           
        }else{
            alert("failed to login please try again with valid email and password")
        }
}

  return (
    <div>
      <div className="input-wrapper">
        <input type="text" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="enter email" className="input-field" />
      </div>
      <div className="input-wrapper">
        <input
          type="password"
          placeholder="enter password here"
          className="input-field"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />
      </div>
      <div className="input-wrapper">
        <button className="button" onClick={loginHandle}>Login </button>
      </div>
    </div>
  );
};

export default UserLogin;
