import React, { useEffect, useState } from 'react'
import "./Style/Navbar.css"
import axios from 'axios'
const apiURL = process.env.REACT_APP_API_URL;
export default function Navbar() {
  const [protectedData , setProtectedData] = useState({
    email : "",
    username: "",

  })

   useEffect( ()=> {
     axios.get(`${apiURL}/api/v1/user/protectedData` , {
      withCredentials: true
     }).then((res)=> {
      const data = res.data.user;
        setProtectedData({
          email : data.email ,
          username : data.username 
        });
     }).catch((e)=> window.location.href="/")
   }, [])

  const logout = async()=> {
     await axios.get(`${apiURL}/api/v1/user/userLogout` , {
      withCredentials: true
     })
     window.location.href="/"
     console.log("user loged out ");

  }

  return (
    <div className='container'>
        
        <div className='navbar'>
            <div className='text'>
                PasswordManager
            </div>
           <div className="btn-group">
  <button type="button" className=" user btn btn-danger dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
    U
  </button>
  <ul className="dropdown-menu">
    <li><a className="dropdown-item text-decoration-underline" href="#">user details :  </a></li>
    <li><a className="dropdown-item" href="#">{protectedData.username}</a></li>
    <li><a className="dropdown-item" href="#">{protectedData.email}</a></li>
    <li><hr className="dropdown-divider"></hr> </li>
    <li><a className="dropdown-item text-danger" href="#" onClick={logout}>LogOut--</a></li>
  </ul>
</div>
        </div>

    </div>
  )
}

//  rgb(25, 222, 18)