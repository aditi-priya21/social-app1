import React from 'react'
import '../style/detail.css'
import { useNavigate } from 'react-router-dom'

const Detail = () => {
  return (
    <>    
<div className='box'>
<div><img src="/images/jeans.avif" alt="" /></div>
<hr />
<div className='first_line'>
  <div><h3>Jeans</h3></div>
  <div className='discription'>
    
    <div><b>XL</b></div>
    <div><b>Blue</b></div>
  </div>
</div>
<div className='about'>
  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. In, reiciendis.</p>
  <hr />
  <div className='price'><b>$250</b></div>
</div>
<hr />
<button >Buy Now</button>
</div>



    </>
  )
}

export default Detail
