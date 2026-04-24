import React from 'react'
import {useState} from 'react'
import "../cssfiles/form.css"

const Form = () => {
    const [username,setUsername]=useState("");
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const [confirmpassword,setConfirmpassword]=useState("");

    const [Errorusername,setErrorUsername]=useState("");
    const [Erroremail,setErrorEmail]=useState("");
    const [Errorpassword,setErrorPassword]=useState("");
    const [Errorconfirmpassword,setErrorConfirmpassword]=useState("");

    const [usernameColor,setUsernameColor]=useState("");
    const [emailColor,setEmailColor]=useState("");
    const [passwordColor,setPasswordColor]=useState("");
    const [confirmpasswordColor,setConfirmpasswordColor]=useState("");

    const validate = (e) => {
        e.preventDefault();

        if(username.length >=8){
            setErrorUsername("");
            setUsernameColor("green");
        }
        else{
            setErrorUsername("Username must be of atleast 8 characters!");
            setUsernameColor("red");
        }

        if(email.includes("@gmail")){
            setErrorEmail("");
            setEmailColor("green");
        }else{
            setErrorEmail("Email must include @gmail!");
            setEmailColor("red");
        }  
        
        if(password.length >=8){
            setErrorPassword("");
            setPasswordColor("green");
        }else{
            setErrorPassword("Password must have atleast 8 chars!");
            setPasswordColor("red");
        }    

        if(password != "" && password==confirmpassword){
            setErrorConfirmpassword("");
            setConfirmpasswordColor("green");
        }else{
            setErrorConfirmpassword("passwords doesn't match!");
            setConfirmpasswordColor("red");
        }


    }


  return (<>
    <div className='card'>
        <div className="card-image"></div>

        <form>
            <input placeholder='Username' type="text" style={{borderColor:usernameColor}} value={username} onChange={(e)=>setUsername(e.target.value)} />
            <p className="error">{Errorusername}</p>

            <input placeholder='Email' type="text" style={{borderColor:emailColor}} value={email} onChange={(e)=>setEmail(e.target.value)} />
            <p className="error">{Erroremail}</p>

            <input placeholder='Password' type="password" style={{borderColor:passwordColor}} value={password} onChange={(e)=>setPassword(e.target.value)} />
            <p className="error">{Errorpassword}</p>

            <input placeholder='Confirm Password' type="password" style={{borderColor:confirmpasswordColor}} value={confirmpassword} onChange={(e)=>setConfirmpassword(e.target.value)} />
            <p className="error">{Errorconfirmpassword}</p>  

            <button className="submit-btn" onClick={validate}>Submit</button>          
        </form>
    </div>
    </>
  )
}

export default Form