import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import Home from './Home';
import { Route , BrowserRouter as Router,Routes} from 'react-router-dom';
import { SnackbarProvider } from 'notistack'; 

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(

 <SnackbarProvider maxSnack={3}>
 <Router>
  <Routes>
     <Route path='/PasswordManager' element={<Home></Home>}></Route>
     <Route path='/' element={<App></App>}></Route>
  </Routes>
 </Router>
</SnackbarProvider>

);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
