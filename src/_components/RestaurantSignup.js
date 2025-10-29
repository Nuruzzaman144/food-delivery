
  import { useRouter } from 'next/navigation';
  import { useState } from 'react';

  const RestaurantSignup = () => {
    const [email,setEmail]=useState('');
    const [password,setPassword]=useState('');
    const [c_password,setC_password]=useState('');
    const [name,setName]=useState('');
    const [city,setCity]=useState('');
    const [address,setAddress]=useState('');
    const [contact,setContact]=useState('');
    const router=useRouter();
    const [error,setError]=useState(false);
    const [passwordError,setPasswordError]=useState(false);


    
    
    

    const handsignup= async(e)=>{

       e.preventDefault();


      if(password !==c_password){
        setPasswordError(true);
        return ;
      }else{
        setPasswordError(false);
        
      } 
      if( !name ||!city ||!address || !contact ||!email || !password || !c_password){
        setError(true);
        return;
        
      }else{
        setError(false);
      }
    
    

     

      let response=await fetch("http://localhost:3000/api/restaurant",{
        method:"POST",
        body:JSON.stringify({name,city,address,contact,email,password,c_password})
      })
      response=await response.json();
      if(response.success){
        
        console.log(response);
        const{result} =response
        delete result.password;
        localStorage.setItem("restaurantUser",JSON.stringify(result));
        router.push("/restaurant/dashboard");
      }

      


    }
      
    return (
      <>
      <h3>Sign Up</h3>
      <form onSubmit={handsignup}>
        <div className='input-wrapper'>
          <input type='text' placeholder='Enter your email here' className='input-field' onChange={(e)=>setEmail(e.target.value)} value={email}/>
          {
            error && !email &&<span className='input-error'>Please enter the valid email </span>
          }
          
        </div>
      <div className='input-wrapper'>
          <input type='password' placeholder='Enter your password here'className='input-field' onChange={(e)=>setPassword(e.target.value)} value={password} autoComplete="new-password"/>
          {
            passwordError && <span className='input-error'>Password and Confirm Passord did not match</span>
          }
          {
            error && !password &&<span className='input-error'>Please enter the valid password </span>
          }
        </div>
        
      <div className='input-wrapper'>
          <input type='password' placeholder='Confirm password'className='input-field' onChange={(e)=>setC_password(e.target.value)} value={c_password} autoComplete="new-password"/>
          {
            passwordError && <span className='input-error'>Password and Confirm Passord did not match</span>
          }
          {
            error && !c_password &&<span className='input-error'>Please enter the valid confirm password </span>
          }
        </div>
      <div className='input-wrapper'>
          <input type='text' placeholder='Enter Restaruant Name'className='input-field' onChange={(e)=>setName(e.target.value)} value={name} autoComplete="username"/>
          {
            error && !name &&<span className='input-error'>Please enter the Name </span>
          }
        </div>
      <div className='input-wrapper'>
          <input type='text' placeholder='Enter city'className='input-field' onChange={(e)=>setCity(e.target.value)} value={city}/>
          {
            error && !city &&<span className='input-error'>Please enter the City </span>
          }
        </div>
        
      <div className='input-wrapper'>
          <input type='text' placeholder='Enter Full Address'className='input-field' onChange={(e)=>setAddress(e.target.value)} value={address}/>
          {
            error && !address &&<span className='input-error'>Please enter the valid Address </span>
          }
        </div>
      <div className='input-wrapper'>
          <input type='text' placeholder='Enter Contact No'className='input-field' onChange={(e)=>setContact(e.target.value)} value={contact}/>
          {
            error && !contact &&<span className='input-error'>Please enter the valid contact </span>
          }
        </div>
      <div className='input-wrapper'>
          <button type='submit' className='button '>Sign Up</button>
        </div>
      </form>
      </>
    )
  }

  export default RestaurantSignup