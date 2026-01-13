import React, { useState, Link } from 'react'
import { useHistory } from 'react-router-dom/cjs/react-router-dom.min';

const Login = (props) => {
    const [credentials, setCredentials] = useState({email:"", password:""});
    let history = useHistory();

    const handleSubmit = async (e)=>{
        e.preventDefault();
        const response = await fetch(`http://localhost:5000/api/auth/login`, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({email: credentials.email, password: credentials.password})
        })
        const json = await response.json();
        console.log(json);
        if(json.success){
            // save auth-token and redirect the page
            localStorage.setItem("token", json.authToken);
            history.push("/");
            props.showAlert("Login Successful", "success")
        }else{
            props.showAlert("Invalid Credintials", "danger")
        }
    }
     const onChange = (e)=>{
        setCredentials({...credentials, [e.target.name] : e.target.value});
    }

    const handleOnClick = ()=>{
        history.push("/signup");
    }

    return (
        <div>
            <form className='container mt-3' onSubmit={handleSubmit}>
                <h2>Login to Continue to iNotebook</h2>
                <div className="my-3">
                    <label htmlFor="email" className="form-label">Email address</label>
                    <input type="email" className="form-control" id="email" name='email' value={credentials.email} onChange={onChange} aria-describedby="emailHelp" />
                    <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
                </div>
                <div className="mb-3">
                    <label htmlFor="password" className="form-label">Password</label>
                    <input type="password" className="form-control" name='password' value={credentials.password} onChange={onChange} id="password" />
                </div>
                <button type="submit" className="btn btn-primary">Submit</button>
                <p><a onClick={handleOnClick} href="/signup">Create new account</a></p>
            </form>
        </div>
    )
}

export default Login
