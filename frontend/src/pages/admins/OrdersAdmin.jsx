import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function OrdersAdmin() {
    const [orders, setOrders] = useState([])

    async function getOrders() {
        try {
            const response = await axios.get("http://localhost:8000/api/admin/order");
            setOrders(response.data);
        } catch (error) {

        }
    }

    async function updateStatusOrder(value, id) {
        try {
            const response = await axios.put(`http://localhost:8000/api/admin/order/${id}`, { status_order: value }, {
                headers: {
                    Accept: "application/json"
                }
            });
            getOrders();
        } catch (error) {

        }
    }

    async function updateStatusPayment(value, id) {
        try {
            const response = await axios.put(`http://localhost:8000/api/admin/order/${id}`, { status_payment: value })
            getOrders();
        } catch (error) {

        }
    }

    useEffect(() => {
        getOrders()
    }, [])
    return (

        <>
            <div style={{ width: "250px", top: 0 }} className="bg-dark position-fixed p-3 text-white vh-100">
                <h4 className=" text-center">My Dashboard</h4>
                <hr />

                <ul className="nav row">
                    <li className="nav-item">
                        <Link to={"/admin/dashboard"} className="nav-link text-white">Dashboard</Link>
                    </li>
                    <li className="nav-item">
                        <Link to={"/admin/products"} className="nav-link text-white">Products</Link>
                    </li>
                    <li className="nav-item">
                        <Link to={"/admin/orders"} className="nav-link text-white">Orders</Link>
                    </li>
                </ul>
            </div>

            <div style={{ marginLeft: "250px" }}>
                <nav className="navbar navbar-light bg-light shadow-sm px-5 position-fixed" style={{ height: "60px", top: 0, left: "250px", right: 0, height: "60px", zIndex: 1000 }}>
                    <span className="navbar-brand">Orders</span>
                    <div className="text-end">
                        <button className="btn btn-outline-primary">Logout</button>
                    </div>
                </nav>

                <div className="container-fluid" style={{ marginTop: "80px" }}>
                    <div className="container">
                        <div className="card p-3">
                            <h3 className="mb-3">List Orders</h3>

                            <table className="table table-striped algin-middle">
                                <thead className="table-dark">
                                    <tr>
                                        <th>No.</th>
                                        <th>User</th>
                                        <th>Product</th>
                                        <th>Amount</th>
                                        <th>Total Price</th>
                                        <th>Status Order</th>
                                        <th>Status Payment</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.map((order, index) => (

                                        <tr className="" key={index}>
                                            <td>{index + 1}</td>
                                            <td>{order.user.name}</td>
                                            <td>{order.product.name}</td>
                                            <td>{order.amount}</td>
                                            <td>{order.total_price}</td>
                                            <td>
                                                <select onChange={(e) => updateStatusOrder(e.target.value, order.id)} defaultValue={order.status_order} name="" id="" className="form-select">
                                                    <option value="pending">Pending</option>
                                                    <option value="accepted">Accepted</option>
                                                    <option value="rejected">Rejected</option>
                                                </select>
                                            </td>
                                            <td>
                                                <select onChange={(e) => updateStatusPayment(e.target.value, order.id)} defaultValue={order.status_payment} name="" id="" className="form-select">
                                                    <option value="pending">Pending</option>
                                                    <option value="accepted">Accepted</option>
                                                    <option value="rejected">Rejected</option>
                                                </select>

                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}