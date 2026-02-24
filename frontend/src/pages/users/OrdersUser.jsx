import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router";

export default function OrdersUser() {
    const [orders, setOrders] = useState([])

    async function getAllorders() {

        try {
            const response = await axios.get("http://localhost:8000/api/get-all-order", {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            })
            setOrders(response.data)


        } catch (error) {

        }
    }

    useEffect(() => {
        getAllorders()
    }, [])

    return (
        <>
            <nav className="navbar navbar-expand navbar-dark bg-dark px-4">
                <div className="navbar-brand">
                    <h5>Coba</h5>
                </div>

                <ul className="navbar-nav ms-auto">
                    <li className="nav-item">
                        <Link to={`/dashboard`} className="nav-link">Product</Link>
                    </li>
                    <li className="nav-item">
                        <Link to={`/orders`} className="nav-link">Orders</Link>
                    </li>
                </ul>
            </nav>

            <div className="container-fluid vw-100 bg-light p-4">
                <h1 className="text-center fw-bold">Orders</h1>
            </div>
            <div className="container-fluid mt-4">
                <h3>Your Orders</h3>

                <div className="row mt-4">
                    {orders.map((order, index) => (

                        <div key={index} className="col-md-3">
                            <div className="card card-sm border-0 rounded-4 shadow-sm ">
                                <img src={`http://localhost:8000/storage/${order.product.image}`} className="card-img-top rounded-top-4" alt="" />
                                <div className="card-body">
                                    <div className="d-flex justify-content-between">

                                        <h3>{order.product.name}</h3> <span className="text-muted">{order.amount}x</span>
                                    </div>

                                    <h4 className="fw-bold text-primary">Rp. {Number(order.total_price).toLocaleString()}</h4>
                                    <p>Status payment : <span className="badge bg-success">{order.status_payment}</span></p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}