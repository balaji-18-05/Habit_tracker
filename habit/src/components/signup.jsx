import axios from 'axios'
import "../styles/login.css"
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
export default function login() {
    const navigate = useNavigate()
    const [username, setusername] = useState("")
    const [mail, setmail] = useState("")
    const [password, setpassword] = useState("")
    const [repassword, setrepassword] = useState("")



    const addUser = async (e) => {
        e.preventDefault();
        if (password !== repassword) return alert("re-enter the password correctly")
        if (username === "" || password === "" || mail === "") return alert("bhenchod")
        const user = { mail, username, password }
        const res = await axios.post("http://localhost:5000/adduser", user)

        if (res.data.message === "done") {
            navigate("/login");
        }
        else if (res.data.message === "user exists") {
            return alert("username already exists");
        }

    }

    return (
        <div className='loginmain'>
            <div className='logincontainer'>
                <form onSubmit={(e) => addUser(e)}>
                    <label htmlFor="">Email : </label>
                    <input type="text" name="" id="" onChange={(e) => setmail(e.target.value)} />
                    <label htmlFor="">username : </label>
                    <input type="text" name="" id="" onChange={(e) => setusername(e.target.value)} />
                    <label htmlFor="" >password :</label>
                    <input type="password" name="" id="" onChange={(e) => setpassword(e.target.value)} />
                    <label htmlFor="" >re-enter password : </label>
                    <input type="password" name="" id="" onChange={(e) => setrepassword(e.target.value)} />
                    <input type="submit" name="" id="" />
                    <p onClick={()=>navigate("/login")}>login</p>
                </form>
            </div>
        </div>
    )
}
