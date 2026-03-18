import React, { useEffect, useState } from 'react'

const FormComponent = () => {
    const [email, SetEmail] = useState("example@gmail.com");
    const [password, SetPassword] = useState("12345");

        function changepwd(event){
            SetPassword(event.target.value);
        
        }

    //onsubmit
    function submitform(event){
        event.preventDefault();
        SetPassword(password);
        SetEmail(email);
        console.log("Email:", email);
        console.log("Password:", password);
    }

    // useEffect(()=>{
    //     console.log(email);
    //     console.log(password);
    // },[email, password])
  return (
    <div>
        <h1>OnChange and OnSubmit Events</h1>
      <form action="" 
      onSubmit={submitform}
      >
        <input
        value={email}
        name='Email'
        type='email'
        placeholder='UserEmail'
        onChange={(event)=> SetEmail(event.target.value)}
        />
        <br />
        <input type="password" 
        value={password} 
        name='password' 
        placeholder='UserPassword'
        onChange={changepwd}
        />
        <br />
        <button type='submit'>Submit</button>
      </form>
    </div>
  )
}

export default FormComponent
