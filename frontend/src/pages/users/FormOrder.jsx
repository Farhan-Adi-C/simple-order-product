import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

export default function FormOrder() {
    const [product, setProduct] = useState({})
    const [amount, setAmount] = useState(0)
    const [address, setAddress] = useState("")
    const {id} = useParams();
    const navigate = useNavigate();



    async function getProductById() {
        try {
            const response = await axios.get(`http://localhost:8000/api/product/${id}`)

            setProduct(response.data)
        } catch (error) {
            
        }
    }

    async function handleForm(e) {
        e.preventDefault();

        try {
            const response = await axios.post("http://localhost:8000/api/order", {
                product_id: id,
                amount: amount,
                address: address
            }, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            })

            navigate("/dashboard")
        } catch (error) {
            console.log(error.response.data.message);
            
        }
    }

    useEffect(() => {
        getProductById()
    }, [])

    return (
        <>
            <nav className="navbar navbar-expand navbar-dark bg-dark px-5">
                <div className="navbar-brand">
                    <h5>Coba</h5>
                </div>

                <ul className="navbar-nav ms-auto px-5">
                    <li className="nav-item ">
                        <Link className="nav-link" to={"/dashboard"}>Products</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to={"/orders"}>Orders</Link>
                    </li>
                     
                </ul>
            </nav>

            <div className="container-fluid bg-light p-5">
            <h1 className="text-center fw-bold">Form Order</h1>
            </div>

            <div className="container mt-3 ">
                <div className="card">
                  <div className="card-header">
                      <h1>{product?.name}</h1>
                  </div>
                    <div className="card-body">
                        <form onSubmit={handleForm}>

                        <div className="mb-3">
                            <img src={`http://localhost:8000/storage/${product?.image}`} alt="" className="img-thumbnail" style={{maxWidth: "500px"}}  />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="" className="form-label">Amount</label>
                            <input onChange={(e) => setAmount(e.target.value)} type="number" className="form-control" placeholder="0" />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="" className="form-label">Address</label>
                            <textarea onChange={(e) => setAddress(e.target.value)} type="text" className="form-control" />
                        </div>

                        <button className="btn btn-primary" type="submit">Order</button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}