import axios from "axios";
import { useState } from "react"
import { useNavigate } from "react-router-dom";

export default function LoginAdmin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("")
    const navigate = useNavigate();

    async function handleForm(e) {
        e.preventDefault()

        try {
            const response = await axios.post("http://localhost:8000/api/admin/login", {
                email: email,
                password: password
            })

            localStorage.setItem("admin-token", response.data.token)
            navigate("/admin/dashboard")
        } catch (error) {

        }
    }


    return (
        <>
            <div className="container d-flex justify-content-center align-items-center vh-100">
                <div className="card" style={{ width: "600px" }}>
                    <div className="card-body">
                        <form onSubmit={handleForm}>

                            <h1 className="text-center fw-bold">Login Admin</h1>
                            <div className="mb-3">
                                <label htmlFor="" className="form-label">Email</label>
                                <input onChange={(e) => setEmail(e.target.value)} type="email" className="form-control" placeholder="admin@mail.com" />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="" className="form-label">Password</label>
                                <input onChange={(e) => setPassword(e.target.value)} type="password" className="form-control" placeholder="*******" />
                            </div>
                            <button type="submit" className="w-100 btn btn-primary">Login</button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}