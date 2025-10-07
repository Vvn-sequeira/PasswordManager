import React from 'react'
import "./Style/Navbar.css"
export default function Navbar() {
  return (
    <div className='container'>
        
        <div className='navbar'>
            <div className='text'>
                PasswordManager
            </div>
           <div class="btn-group">
  <button type="button" class=" user btn btn-danger dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
    U
  </button>
  <ul class="dropdown-menu">
    <li><a class="dropdown-item" href="#">Action</a></li>
    <li><a class="dropdown-item" href="#">Another action</a></li>
    <li><a class="dropdown-item" href="#">Something else here</a></li>
    <li><hr class="dropdown-divider"></hr> </li>
    <li><a class="dropdown-item" href="#">Separated link</a></li>
  </ul>
</div>
        </div>

    </div>
  )
}

//  rgb(25, 222, 18)