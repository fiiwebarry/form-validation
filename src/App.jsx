import { useState } from "react";

function App() {
  const [error, setError]=useState({});
  const [formData, setFormData]= useState({
    username: "",
    email: '',
    password: '',
    confirmPassword: '',
})

const handleInput=(e)=>{
 const{ name, value} = e.target;
setFormData({...formData, [name]:value})
}
 
const handleSubmit=(e)=>{

 e.preventDefault();
  const Validation= { };
 const usernameRegex = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/;
 const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
 const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;



  if(formData.username.trim ()=== ('')){

      Validation.username= "username is required";
  }
  else if(!usernameRegex.test(formData.username)){
    Validation.username = 'username is invalid';
  }

  if(formData.email.trim ()=== ('')){
     Validation.email= "email is required";
  }
  else if(!emailRegex.test(formData.email)){
    Validation.email = 'email is invalid'
  }
  if(formData.password.trim ()=== ('')){

      Validation.password= "password is required";
  }
  else if(!passwordRegex.test(formData.password)){
    Validation.password = 'password is missing the requirements';
  }
  if(formData.confirmPassword.trim ()=== ('')){

      Validation.confirmPassword= "password dosen't match";
  }
  else if(formData.password!== formData.confirmPassword){
    Validation.confirmPassword= 'password does not match';
  }
  
  setError(Validation);
  if(Object.keys(Validation).length=== 0){}
}
 
  
  return (
    <section  className="grid mx-auto justify-items-center justify-center pt-40">
      <div className="  grid justify-items-center mx-auto gap-7 p-5 rounded-xl border">
        <form className="grid gap-4" onSubmit={handleSubmit}>
          <div className="grid items-center grid-flow-row">
              <div className="grid grid-flow-row gap-2">
             <label htmlFor="username">USERNAME:</label>
            <input
            className="rounded-md border  p-3 w-full"
            type="text"
            name="username"
            placeholder="username"
            onChange={handleInput}
            />
            {error && <p className="text-[red]">{error.username}</p>}
         </div>
          <div className="grid grid-flow-row gap-2">
            <label className="" htmlFor="username">EMAIL:</label>
           <input
            className="rounded-md border p-3  w-full"
            type="text"
            name="email"
            onChange={handleInput}
            />
             {error && <p className="text-[red]">{error.email}</p>}
         </div>
          </div>
        
          
      <div className="grid grid-flow-row gap-2">
        <label htmlFor="username">PASSWORD:</label>
          <input
            className="rounded-md border p-3  mt-1  mb-2 w-[550px]"
            type="text"
            name="password"
            onChange={handleInput}
            
          />
            {error && <p className="text-[red]">{error.password}</p>}
      </div>
      <div className="grid grid-flow-row gap-2">
        <label htmlFor="username"> CONFIRM PASSWORD:</label>
          <input
            className="rounded-md border p-3  mt-1  mb-2 w-[550px]"
            type="text"
            name="confirmPassword"
            onChange={handleInput}
            />
              {error && <p className="text-[red]">{error.confirmPassword}</p>}
      </div>
          
         
          
          <button type="submit" className="rounded-xl text-[#FFFF] font-bold  bg-[blue] w-full py-3">
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}

export default App;
