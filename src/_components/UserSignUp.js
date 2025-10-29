"use client";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const UserSignUp = (props) => {

  console.log("user login" ,props)
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [c_password, setC_password] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [mobile, setMobile] = useState("");
  const router = useRouter();

  const handlSignUp = async () => {
    let response = await fetch("http://localhost:3000/api/user", {
      method: "POST",
      body: JSON.stringify({
        name,
        email,
        password,
        c_password,
        city,
        address,
        mobile,
      }),
    });

    response = await response.json();

    if (response.success) {
      const { result } = response;

      delete result.password;
      localStorage.setItem("user", JSON.stringify({ result }));
     if(props.redirect?.order){

              router.push("/order");
               console.log(" if" ,props)


            }else{
               console.log("else" ,props)

               router.push("/")
            }
    } else {
      alert("user sign up failed");
    }
  };

  return (
    <div>
      <div className="input-wrapper">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="enter your name"
          className="input-field"
        />
      </div>
      <div className="input-wrapper">
        <input
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="enter your email"
          className="input-field"
        />
      </div>
      <div className="input-wrapper">
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="enter your password"
          className="input-field"
        />
      </div>
      <div className="input-wrapper">
        <input
          type="password"
          value={c_password}
          onChange={(e) => setC_password(e.target.value)}
          placeholder="enter your c_password"
          className="input-field"
        />
      </div>
      <div className="input-wrapper">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="enter your city"
          className="input-field"
        />
      </div>
      <div className="input-wrapper">
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="enter your addreess"
          className="input-field"
        />
      </div>
      <div className="input-wrapper">
        <input
          type="number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          placeholder="enter your Mobile Number"
          className="input-field"
        />
      </div>
      <div className="input-wrapper">
        <button onClick={handlSignUp} className="button">
          Sign UP
        </button>
      </div>
    </div>
  );
};

export default UserSignUp;
