import './App.css';
import Userinfo from './Userinfo';
import LoginNavbar from './LoginNavbar';
import { FaShieldAlt } from 'react-icons/fa';

function App() {
  return (
    <div className='App'>
       <LoginNavbar />
       
       <div className="landing-container">
          {/* Left Side: Info & Image */}
          <div className="landing-left">
             <div className="logo-area">
                <FaShieldAlt className="main-logo-icon" />
                <h1>Password Manager</h1>
                <p>Secure & Simple </p>
             </div>
          </div>

          {/* Right Side: Login Form */}
          <div className="landing-right">
             <div className='info'>
                <Userinfo></Userinfo>
             </div>
          </div>
       </div>
    </div>
  );
}

export default App;
