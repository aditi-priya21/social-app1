import React from 'react'
import '../style/login_page.css'
import { useNavigate } from 'react-router-dom'


const Login_page = () => {

  React.useEffect(()=>{
    setEmailBox('');
    setPasswordBox('')
  },[])

const navigate=useNavigate()
  const[emailBox,setEmailBox]=React.useState('')
  const[passwordBox,setPasswordBox]=React.useState('')


const checkData=()=>{
    if(emailBox('') && passwordBox('')){
        alert('plzz fillthe data')
    }
}




const loginUser = async () => {
  if(!emailBox || !passwordBox){
    alert("Please fill all fields");
    return;
  }

  const res = await fetch("http://localhost:5000/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: emailBox, password: passwordBox })
  });

  const data = await res.json();
  alert(data.msg);

  if(data.msg === "Login Success"){
    localStorage.setItem("token", data.token);
    localStorage.setItem("userId", data.userId);
    navigate("/main"); // home page after login
  }
};




  return (
    <>

<div className='center' autoComplete='off' >


  <div className='outer_box'>
<h2>Welcome Back</h2>
<label 
htmlFor="emailBox"
>Email</label>

<input 
type="text"
autoComplete='new-email'
placeholder='Enter your Email' 
id='emailBox'
name='emailBox'
value={emailBox}
onChange={(e)=>{setEmailBox(e.target.value)}}
  />

<label
 htmlFor="passwordBox"
 >Password</label>
<input
 type="password"
 autoComplete='new-password'
    placeholder='Enter your password'
  id='passwordBox'
  name='passwordBox'
value={passwordBox}
onChange={(e)=>{setPasswordBox(e.target.value)}}


  /><br />

<button onClick={()=>{
  loginUser()
}}>Login</button>
{/* <div className='button'>Continue With Google</div>
<div className='button'>Continue Facebook</div> */}
<div>Don't have an account?</div>

<a href='#' onClick={()=>{
  navigate('/signup')}
  
  // checkData()
}>Sign up</a>
  </div> 


        <button onClick={()=>{navigate('/')}}>Back</button>



</div>

   </>
  )
}

export default Login_page
