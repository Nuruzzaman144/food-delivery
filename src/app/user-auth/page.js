"use client"
import CustomerHeader from '@/_components/CustomerHeader'
import UserLogin from '@/_components/UserLogin'
import UserSignUp from '@/_components/UserSignUp'
import React, { useState } from 'react'

const Page = (props) => {

  console.log(props)


  const [login ,setLogin]=useState(true)
  return (
    <div>

        <CustomerHeader/>

        <div className='container'>

       
        
        <h3>{login ? "User Login" : "User sign up"}</h3>
        {
          login ?  <UserLogin redirect={props.searchParams}/>:<UserSignUp redirect={props.searchParams} />
        }
        
       <button onClick={()=>setLogin(!login)} className='button-link'>
        {
          login ? "Do not have account ? Signup" :"Already have account ? Login"
        }
        </button>
        
        </div>
    </div>
  )
}

export default Page