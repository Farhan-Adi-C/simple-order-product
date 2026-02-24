import axios from "axios"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"


export default function DashboardAdmin() {
    const [orders, setOrders] = useState([])
    const [products,setProducts] = useState([])

    async function getOrders() {
        try {
            const response = await axios.get("http://localhost:8000/api/admin/order");
            
            setOrders(response.data)
        } catch (error) {
            
        }
    }

    async function getProducts() {
        try {
            const response = await axios.get("http://localhost:8000/api/admin/product");
            setProducts(response.data)
        } catch (error) {
            
        }
    }    


    useEffect(() => {
        getOrders()
        getProducts()
    }, [])
    return (
        <div>

            {/* Sidebar */}
            <div
                className="bg-dark text-white p-3 position-fixed"
                style={{
                    width: "250px",
                    height: "100vh",
                    top: 0,
                    left: 0
                }}
            >
                <h4 className="text-center">My Dashboard</h4>
                <hr />
                <ul className="nav nav-pills  row">
                    <li className="nav-item">
                        <Link to={"/admin/dashboard"} className="nav-link text-white">Home</Link>
                    </li>
                    <li className="nav-item">
                        <Link to={"/admin/products"} className="nav-link text-white">Products</Link>
                    </li>
                    <li className="nav-item">
                        <Link to={"/admin/orders"} className="nav-link text-white">Orders</Link>
                    </li>
                </ul>
            </div>

            {/* Main Content */}
            <div
                style={{
                    marginLeft: "250px"
                }}
            >

                {/* Topbar */}
                <nav
                    className="navbar navbar-light bg-light shadow-sm px-4 position-fixed"
                    style={{
                        left: "250px",
                        right: 0,
                        top: 0,
                        height: "60px",
                        zIndex: 1000
                    }}
                >
                    <span className="navbar-brand">Dashboard</span>
                    <button className="btn btn-outline-primary btn-sm">Logout</button>
                </nav>

                {/* Page Content */}
                <div
                    className="p-4"
                    style={{
                        marginTop: "60px"
                    }}
                >
                    <h3>Welcome</h3>
                    <div className="row">
                        <div className="col-md-4">
                            <div className="card shadow-sm p-3">
                                Total Users
                                <h4>{products.length}</h4>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="card shadow-sm p-3">
                                Orders
                                <h4>{orders.length}</h4>
                            </div>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    )
}