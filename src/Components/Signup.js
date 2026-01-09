import React, { useState } from 'react';
import { useHistory } from 'react-router-dom/cjs/react-router-dom.min';

const Signup = (props) => {
    const [credential, setcredential] = useState({ name: "", email: "", password: "", cpassword: "" });
    let history = useHistory();

    const onSubmit = async (e) => {
        e.preventDefault();
        const response = await fetch(`http://localhost:5000/api/auth/createuser`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name: credential.name, email: credential.email, password: credential.password })
        })
        const json = await response.json();
        console.log(json);
        if(json.success){
            // save auth-token and redirect the page
            localStorage.setItem("token", json.authToken);
            history.push("/");
            props.showAlert("Account Created Successfully", "success")
        }else{
            props.showAlert("Invalid Details", "danger")
        }

    }
    const onChange = (e) => {
        setcredential({ ...credential, [e.target.name]: e.target.value });
    }

    return (
        <div>
           
            <form className='container mt-3' onSubmit={onSubmit} autoComplete="off">
                <h2 >Create new account on iNotebook</h2>
                <div className="my-3">
                    <label htmlFor="name" className="form-label">Name</label>
                    <input type="text" className="form-control" id="name" name='name' value={credential.name} onChange={onChange} aria-describedby="emailHelp" />
                </div>
                <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email address</label>
                    <input type="email" className="form-control" id="email" name='email' value={credential.email} onChange={onChange} aria-describedby="emailHelp" />
                </div>
                <div className="mb-3">
                    <label htmlFor="password" className="form-label">Password</label>
                    <input type="password" className="form-control" name='password' value={credential.password} onChange={onChange} autoComplete="new-password"id="password" />
                </div>
                <div className="mb-3">
                    <label htmlFor="cpassword" className="form-label">Confirm Password</label>
                    <input type="password" className="form-control" name='cpassword' value={credential.cpassword} onChange={onChange} autoComplete="new-password"id="cpassword" />
                </div>
                <button type="submit" className="btn btn-primary">Submit</button>
            </form>
        </div>
    )
}

export default Signup
