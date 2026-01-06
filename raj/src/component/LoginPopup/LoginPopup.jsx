import React, { useState } from 'react'
import './LoginPopup.css'
import { GiCancel } from "react-icons/gi"

const LoginPopup = ({setShowlogin}) => {

    const [currState,setCurrState] = useState("Login")
  return (
    <div className='login-popup'>
      <form action="" className="login-popup-container">
        <div className="login-popup-title">
            <h2>{currState}</h2>
            <p onClick={()=>setShowlogin(false)}><GiCancel/> </p>
        </div>
        <div className="login-popup-inputs">
          {currState==="Login"?<></>:<input type='text' placeholder='Your name' required /> }
          <input type="email" placeholder='Your email' required />
          <input type='password' placeholder='password' required />
        </div>
        <button>{currState==="Sign Up"?"Create account":"Login"}</button>
        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p>By continuing, i agreee to the terms of use & privacy policy.</p>
        </div>
        {currState==="Login"
        ? <p>Create a new account? <span onClick={()=>setCurrState("Sign Up")}>Click here</span></p>
        :<p>Alrea have a account? <span onClick={()=>setCurrState("Login")}>Login here</span></p>
        }
       
        
      </form>
      
    </div>
  )
}

export default LoginPopup
