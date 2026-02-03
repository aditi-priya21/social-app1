import React from 'react'
import '../style/main_page.css'
import { useNavigate } from 'react-router-dom'

const Main_page = () => {
  const navigate = useNavigate();

  const icon = ['fa-regular fa-user', 'fa-regular fa-heart', 'fa-regular fa-box']
  const item = ['Home', 'Categories', "Men's", 'Womens', 'Jewellers', 'Perfume', 'Blog', 'Hot Offers']

  const pics = ['/images/frock.jpg', '/images/winter_wear.jpg', '/images/lens.webp', '/images/jeans.avif']
  const names = ['dresses & frocks', 'Winter Wear', 'Glasses & Lens', 'Shorts & Jeans']

  const catPic = ['/images/tops.jpg', '/images/shoes.jpg', '/images/jewellery.jpeg', '/images/lens.webp', '/images/watch.webp', '/images/lens.webp', '/images/bags.webp']
  const category = ['Clothes', 'FootWear', 'Jewellery', 'Perfume', 'Cosmetics', 'Glasses', 'Bags']

  const section = [
    '/images/frock.jpg', '/images/winter_wear.jpg', '/images/lens.webp', '/images/jeans.avif',
    '/images/tops.jpg', '/images/shoes.jpg', '/images/jewellery.jpeg', '/images/lens.webp',
    '/images/watch.webp', '/images/lens.webp', '/images/bags.webp'
  ]
  const secName = ['dresses & frocks', 'Winter Wear', 'Glasses & Lens', 'Shorts & Jeans', 'Clothes', 'FootWear', 'Jewellery', 'Perfume', 'Cosmetics', 'Glasses', 'Bags']
  const secDes = ['clothes', 'clothes', 'clothes', 'clothes', 'clothes', 'footwear', 'decor', 'clothes', 'decor', 'decor', 'decor']

  // Unique IDs for every brand
  const footerClothes = [
    { id: 'adidas', img: '/images/adidas.jpeg', name: 'Adidas' },
    { id: 'gucci', img: '/images/gucci.jpg', name: 'Gucci' },
    { id: 'nike', img: '/images/nike.jpg', name: 'Nike' },     // ✅ Nike unique ID
    { id: 'zara', img: '/images/zara.jpg', name: 'Zara' },
  ];

  const footerBeauty = [
    { id: 'fenty1', img: '/images/fenty_beauty.webp', name: 'Fenty Beauty' },
    { id: 'maybelline1', img: '/images/maybelline.avif', name: 'Maybelline' },
    { id: 'fenty2', img: '/images/fenty_beauty.webp', name: 'Fenty Beauty' },
    { id: 'maybelline2', img: '/images/maybelline.avif', name: 'Maybelline' },
  ];

  const footerElectronics = [
    { id: 'electro1', img: '/images/laptop_placeholder.jpg', name: 'ElectroCo' },
    { id: 'electro2', img: '/images/phone_placeholder.jpg', name: 'PhoneBrand' },
    { id: 'electro3', img: '/images/headphones_placeholder.jpg', name: 'SoundTech' },
  ];

  const footerHome = [
    { id: 'home1', img: '/images/decor1.jpg', name: 'HomeStyle' },
    { id: 'home2', img: '/images/decor2.jpg', name: 'CozyHome' },
    { id: 'home3', img: '/images/decor3.jpg', name: 'DecorX' },
  ];

  // ✅ Only Nike goes to confirm
  const handleClick = (id) => {
    if (id === 'nike') {
      navigate(`/confirm/${id}`)
    } else {
      navigate('/404')
    }
  }

  return (
    <>
      <nav className='nav'>
        <h3>E-Commerce Website</h3>

        <div className='iconClass'>
          {icon.map((iconElem, iconId) => (
            <div key={iconId} className="iconBox">
              <div className="smallDot"></div>
              <i className={iconElem}></i>
            </div>
          ))}
        </div>
      </nav>

      <div className='it-em'>
        {item.map((itemElem, itemId) => (
          <div key={itemId}>{itemElem}</div>
        ))}
      </div>

      <div className='container'>
        {pics.map((imgElem, imgId) => (
          <div key={imgId} className='container_box'>
            <img src={imgElem} alt="" />
            <div>
              <div>{names[imgId]}</div>
              <a href="#" className="linkBtn">Show All</a>
            </div>
          </div>
        ))}
      </div>

      <h4>CATEGORY</h4>
      <div className='middle'>
        <div className='cateGory'>
          {catPic.map((catImage, catId) => (
            <div key={catId} className='main'>
              <div className='sideBar'>
                <img src={catImage} alt="" />
                <div>{category[catId]}</div>
              </div>
            </div>
          ))}
        </div>

        <div className='section'>
          {section.map((secElem, secId) => (
            <div key={secId} className='inside_section'>
              <img src={secElem} alt="" />
              <div>
                <div>{secName[secId]}</div>
                <div>{secDes[secId]}</div>
                <div className="priceBox">
                  <span className="newPrice">$50.00</span>
                  {/* <span className="oldPrice">$100.00</span> */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <h1>Our Top Brands</h1>

      <h2>For Clothes</h2>
      <div className='outerWrap'>
        {footerClothes.map((item) => (
          <div key={item.id} className='wrap'>
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            <button onClick={() => handleClick(item.id)}>Show</button>
          </div>
        ))}
      </div>

      <h2>Beauty Products</h2>
      <div className='outerWrap'>
        {footerBeauty.map((item) => (
          <div key={item.id} className='wrap'>
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            <button onClick={() => handleClick(item.id)}>Show</button>
          </div>
        ))}
      </div>

      <h2>For Electronics</h2>
      <div className='outerWrap'>
        {footerElectronics.map((item) => (
          <div key={item.id} className='wrap'>
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            <button onClick={() => handleClick(item.id)}>Show</button>
          </div>
        ))}
      </div>

      <h2>Home Decor</h2>
      <div className='outerWrap'>
        {footerHome.map((item) => (
          <div key={item.id} className='wrap'>
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            <button onClick={() => handleClick(item.id)}>Show</button>
          </div>
        ))}
      </div>
    </>
  )
}

export default Main_page;


