import axios from 'axios'
import { useNavigate } from 'react-router';

export default function LoginUser() {
    const navigate = useNavigate();


    async function handleForm(e) {
        e.preventDefault();
        let formData = new FormData(e.target);
        console.log(formData);
        
        try {
            const response = await axios.post("http://localhost:8000/api/login", formData, {
                headers: {
                    Accept: "application/json"
                }
            })

            localStorage.setItem("token", response.data.token)

            navigate("/dashboard")
        } catch (error) {
            
        }
    } 

    return (
       <div className="container d-flex justify-content-center align-items-center vh-100">
            <div className="card" style={{width: "600px"}}>
                <div className="card-body">
                    <div className="card-title">

                    <h1 className="fw-bold text-center">Login Page</h1>
                    </div>
                    <form onSubmit={handleForm}>
                        <div className="mb-4">
                            <label htmlFor="email" className="form-label">Email</label>
                            <input name='email' id="email" type="text" placeholder="test@mail.com" className="form-control" />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="password" className="form-label">Password</label>
                            <input name='password' id="password" type="password" placeholder="*******"  className="form-control" />
                        </div>

                 
                        <button type='submit' className="btn btn-primary w-100">Submit</button>
                    </form>
                </div>
            </div>
       </div>
    );
}