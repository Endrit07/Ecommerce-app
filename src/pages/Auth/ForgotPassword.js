import React, {useState} from 'react'
import Layout from './../../components/Layout/Layout.js';
import axios from 'axios';
import {useNavigate} from 'react-router-dom'
import toast from "react-toastify";
import "../../styles/AuthStyles.css";

const ForgotPassword = () => {
     
    const[email,setEmail]= useState("");
    const [newPassword,setNewPassword]= useState("");
    const [answer,setAnswer]= useState("");
    
   
    const navigate = useNavigate();
  

     //form function 
const handleSubmit =  async(e) => {
  e.preventDefault();
 try{
  const res = await axios.post("/api/v1/auth/forgot-password",
    {email,newPassword,answer}
  );
  if(res && res.data.success){
    toast.success(res.data.message);
    
    navigate("/login");
  }else{
    toast.error(res.data.message);
  }
 } catch(error) {
  console.log(error);
  toast.error('Something went wrong');
 }
};

console.log(process.env.REACT_APP_API)
    
  return (
     <Layout title="Forgot Password - Ecommerce App">
              <div className="register">
              <form onSubmit={handleSubmit}>
              <h4>Reset Password</h4>
          
          
          <div className="mb-3">
           
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="form-control" id="exampleInputEmail1" placeholder="Enter your email" required/>
           
          </div>

          <div className="mb-3">
           
            <input type="text" value={answer} onChange={(e) => setAnswer(e.target.value)} className="form-control" id="exampleInputEmail1" placeholder="Enter your favorite sport name " required/>
           
          </div>
          <div className="mb-3">
            
            <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="form-control" id="exampleInputPassword1" placeholder="Enter your password" required/>
          </div>
        
          
         
          <button type="submit" className="btn btn-primary">Login</button>
        </form>
        
              </div>
              </Layout>
  )
}

export default ForgotPassword