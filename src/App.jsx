import React, { useState } from 'react'
import './App.css'
export default function App() {
  const IMGURL = import.meta.env.BASE_URL;
    const[isLoginView, setIsLoginView] = useState(true);  
    const[tooglePassword, setTooglePassword] = useState("password"); 

    function switchView(){
       setIsLoginView(isLoginView===true?false:true);
    }
    function tooglePwd(){
      setTooglePassword(tooglePassword==="password"?"text":"password");
    }

  return (
    <div className='app'>
      {isLoginView===true &&
      <div className='login-container'>
        <h2>Sign in with email</h2>
        <div className='input-group'>
          <img className='left-icon' src={IMGURL + "mail.png"} alt=""/>
          <label>Email :   </label>
          <input type='text' placeholder='Enter your emailID'/>
        </div>
        <div className='input-group'>
            <img className='left-icon' src={IMGURL + "lock.png"} alt='' />
            <input type={tooglePassword} placeholder='Enter your password' />
            <img className='right-icon' src={IMGURL + "eye.png"} alt='' onClick={()=>tooglePwd()} />
          </div>
        <p>Don't have an account?<label onClick={()=>switchView()}>Sign up</label></p>
        <button>Sign In</button>
     </div>
      }
      {isLoginView===false &&
      <div className='login-container'>
        <h2>Register for a new account</h2>

        <div className='input-group'>
          <img className='left-icon' src={IMGURL + "user.png"} alt=""/>
          <input type='text' placeholder='Full Name'/>
          </div>

          <div className='input-group'>
          <img className='left-icon' src={IMGURL + "user.png"} alt=""/>
          <input type='text' placeholder='Last Name'/>
          </div>

           <div className='input-group'>
          <img className='left-icon' src={IMGURL + "phone.png"} alt=""/>
          <input type='text' placeholder='Phone Number'/>
          </div>

          <div className='input-group'>
          <img className='left-icon' src={IMGURL + "phone.png"} alt=""/>
          <input type='text' placeholder='Password'/>
          </div>

        <button>Create a Account</button>
        <p>If you have account already <label onClick={()=>switchView()}>Sign in</label></p>
      </div>
      }
    </div>
  );
}