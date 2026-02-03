import React from 'react';
import '../style/login_page.css';
import { useNavigate } from 'react-router-dom';

const Admin_login = () => {
  const navigate = useNavigate();
  const [emailBox, setEmailBox] = React.useState('');
  const [passwordBox, setPasswordBox] = React.useState('');

  React.useEffect(() => {
    setEmailBox('');
    setPasswordBox('');
  }, []);

  const checkData = () => {
    // Specific allowed credentials
    const adminEmail = "admin@gmail.com";
    const adminPassword = "123456";

    if (!emailBox || !passwordBox) {
      alert("Please fill out all fields");
      return;
    }

    // Check if both match
    if (emailBox === adminEmail && passwordBox === adminPassword) {
      alert("Login successful");
      navigate("/admin/products"); // change to your route
    } else {
      alert("Incorrect email or password");
    }
  };

  return (
    <>
      <div className='center' autoComplete='off'>
        <div className='outer_box'>
          <h2>Welcome Admin</h2>

          <label htmlFor="emailBox">Email</label>
          <input
            type="text"
            autoComplete='new-email'
            placeholder='Enter your Email'
            id='emailBox'
            name='emailBox'
            value={emailBox}
            onChange={(e) => setEmailBox(e.target.value)}
          />

          <label htmlFor="passwordBox">Password</label>
          <input
            type="password"
            autoComplete='new-password'
            placeholder='Enter your password'
            id='passwordBox'
            name='passwordBox'
            value={passwordBox}
            onChange={(e) => setPasswordBox(e.target.value)}
          /><br />

          <button onClick={checkData}>Login</button>
          <div className='button'>Continue With Google</div>
        </div>

        <button onClick={() => navigate('/')}>Back</button>
      </div>
    </>
  );
};

export default Admin_login;
