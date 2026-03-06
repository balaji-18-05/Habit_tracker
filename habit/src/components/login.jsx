import axios from 'axios'
import "../styles/login.css"
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
export default function login() {
    const navigate = useNavigate()
    const [username, setusername] = useState("")
    const [password, setpassword] = useState("")
    const [Resgistrationstatus, setResgistrationstatus] = useState("")
    const checkUser = async (e) => {
        e.preventDefault()
        if (username === "" || password === "") return alert("bhenchod")
        const user = { username, password }
        const res = await axios.post("http://localhost:5000/checkuser", user)
        if (res.data.message === "done") {
            localStorage.setItem("username", res.data.s.username);
            setResgistrationstatus("done")
            navigate("/");
        }
        else if (res.data.message === "not registered") {
            setResgistrationstatus("not registered")
        }
        else if (res.data.message === "password incorrect") {
            setResgistrationstatus("password incorrect")
        }
    }

    return (
        <div className='loginmain'>
            <div className='logincontainer'>
                <form onSubmit={(e) => checkUser(e)}>
                        <label htmlFor="">username :</label>
                        <input type="text" name="" id="" onChange={(e) => setusername(e.target.value)} />
                  
                        <label htmlFor="" >password :</label>
                        <input type="password" name="" id="" onChange={(e) => setpassword(e.target.value)} />
                    
                    <button type='submit'> submit </button>
                    <div className='forgotpassword'>
                        <p>forgot password ?</p>
                        <p id="regis_status"> {Resgistrationstatus}</p>
                    </div>
                </form>
                <button onClick={() => navigate("/signup")}>signup</button>
            </div>
        </div>
    )
}
