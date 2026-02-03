
//////////// using Param so to read URL /////////


import React from 'react';
import '../style/confirmation_page.css';
import { useParams, useNavigate } from 'react-router-dom';
import Nike from './nike'

const Confirmation_page = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const genders = ['Womens', 'Men', 'Kids'];
  const allowedGender = 'Womens'; //  Only Womens is allowed

  const handleClick = (gender) => {
    if (gender === allowedGender) {
      navigate(`/nike/${id}/${gender}`);
    } else {
      navigate('/404');
    }
  };

  return (
    <>
      {genders.map((gender, index) => (
        <div
          className="box"
          key={index}
          onClick={() => handleClick(gender)}
          style={{ cursor: 'pointer' }}
        >
          For {gender}
        </div>
      ))}
    </>
  );
};

export default Confirmation_page;

