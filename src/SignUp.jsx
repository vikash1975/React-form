import React,{useState} from "react";

function SignUp(){
const [email,setEmail]=useState("");
const [emailValid,setEmailValid]=useState(null);

const [password,setPassword]=useState("");
const [passwordValid,setPasswordValid]=useState(null);

const [confirmPassword,setConfirmPassword]=useState("");
const [confirmValid,setConfirmValid]=useState(null);

const validateEmail=(value)=>{
  setEmail(value);

  if(value.includes("@") && value.includes(".")){
    setEmailValid(true);
  }else{
    setEmailValid(false);
  }
};



const validatePassword=(value)=>{
  setPassword(value);
  setPasswordValid(value.length>=8);
}

const validateConfirm=(value)=>{
  setConfirmPassword(value);
  setConfirmValid(value===password && value!=="");
}

const handleSubmit=(e)=>{
  e.preventDefault();

if(!emailValid || !passwordValid || !confirmValid){
  alert("Form cannot be submitted");
  return;
}

alert("Form submitted successfully");

}
    
    return(
    <form className="form" onSubmit={handleSubmit}>
      <h2>Create Account</h2>
      <div className="input-group">
        <label>Email</label><br></br>
        <input type="text"
               value={email}
               onChange={(e)=>validateEmail(e.target.value)}
               className={emailValid===null ? "":emailValid ? "valid-input" :"invalid-input"}
               placeholder="Enter your email"
               />

               {emailValid===false && (<p className="error">Enter a valid email adress</p>)}
      </div>
      
      <div className="input-group">
        <label>Password</label><br></br>
        <input type="password"
               value={password}
               onChange={(e)=>validatePassword(e.target.value)}
               className={passwordValid===null ? "":passwordValid ? "valid-input" :"invalid-input"}
               placeholder="Enter your password"
               />

               {passwordValid===false &&(<p className="error">Password must be 8 characters</p>)}
      </div>

<div className="input-group">
  <label>Confirm Password</label><br></br>
  <input type="password"
         value={confirmPassword}
         onChange={(e)=>validateConfirm(e.target.value)}
         className={confirmValid===null ? "":confirmValid ? "valid-input" :"invalid-input"}
         placeholder="Re-enter your password"
         />

         {confirmValid ===false && (<p className="error">Passwords do not match</p>)}
</div>

<button className="btn-submit" type="submit">Sign Up</button>

    </form>
    )
}

export default SignUp;