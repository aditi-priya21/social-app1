import React from 'react'
import '../style/login_page.css'
import { useNavigate } from 'react-router-dom'

const Signup_page = () => {


const signupUsers = async () => {
  if(!email || !password){
    alert("Please fill all fields");
    return;
  }

  const res = await fetch("http://localhost:5000/signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();
  alert(data.msg);

  if(data.msg === "Signup Success"){
    navigate("/main");
  }
};



const navigate=useNavigate()


  React.useEffect(()=>{
    setEmail('');
    setPassword('')
  },[])

  const[email,setEmail]=React.useState('')
  const[password,setPassword]=React.useState('')

  return (
    <>

<div   className='center' >

  <div className='outer_box'>

<h2>Welcome!!!</h2>
<label 
htmlFor="email"
>Email</label>

<input 
type="text"
placeholder='Enter your mail' 
id='email'
autoComplete='new-email'
name='email'
value={email}
onChange={(e)=>{setEmail(e.target.value)}}
  />

<label
 htmlFor="password"
 >Password</label>
<input
 type="password"
  placeholder='Make your password'
autoComplete='new-password'
  id='password'
  name='password'
value={password}
onChange={(e)=>{setPassword(e.target.value)}}


  /><br />

<button onClick={()=>{
  signupUsers()
}}>Signup</button>
<div className='button'>Continue With Google</div>

<div>

</div>


  </div> 

        <button onClick={()=>{navigate('/')}}>Back</button>


</div>

   </>
  )
}

export default Signup_page
