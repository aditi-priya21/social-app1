import React from 'react'
import '../style/first_page.css'
import { useNavigate } from 'react-router-dom'

const First_page = () => {

const navigate=useNavigate()

  return (
    <>
      <div className='center'>
<button onClick={()=>{
    navigate('/signup')
}}>SignUp</button>
<button onClick={()=>{
    navigate('/login')
}}>LogIn</button>
<button onClick={()=>{
  navigate('/admin_login')
}}>LogIn As Admin</button>
      </div>

    </>
  )
}

export default First_page
