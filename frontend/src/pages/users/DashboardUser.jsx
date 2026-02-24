import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function DashboardUser() {
    const [products, setProducts] = useState([]);

    async function getProduct() {
        try {
            const response = await axios.get("http://localhost:8000/api/product");

            setProducts(response.data);

        } catch (error) {

        }
    }

    useEffect(() => {
        getProduct();
    }, [])
    return (
        <>
            <nav className="navbar-expand navbar navbar-dark bg-dark px-4">
                <div className="navbar-brand">
                    <h5>Coba</h5>
                </div>

                <ul className="navbar-nav ms-auto">
                    <li className="nav-item ">
                        <Link className="nav-link" to={"/dashboard"}>Products</Link>
                    </li>
                    <li className="nav-item">
                        <Link className="nav-link" to={"/orders"}>Orders</Link>
                    </li>
                </ul>
            </nav>


            <div className="container-fluid vw-100 bg-light p-4">
                <h1 className="text-center fw-bold">Welcome to Orderan Page</h1>
            </div>

            <div className="container mt-4">
                <h3 className="fw-bold mb-4">Product List</h3>

                <div className="row g-4">

                    {products.map((product) => (

                        <div key={product.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                            <div className="card h-100 shadow-sm border-0 rounded-4">

                                <div style={{ height: "200px", overflow: "hidden" }}>
                                    <img
                                        src={`http://localhost:8000/storage/${product.image}`}
                                        className="card-img-top w-100 h-100"
                                        style={{ objectFit: "cover" }}
                                        alt="product"
                                    />
                                </div>

                                <div className="card-body d-flex flex-column">

                                    <h6 className="fw-bold text-truncate">
                                        {product.name}
                                    </h6>

                                    <div className="mb-2">
                                        {product.tag.map((tag) => (
                                            <span
                                                key={tag.id}
                                                className="badge bg-primary-subtle text-primary me-1 mb-1"
                                            >
                                                {tag.tag}
                                            </span>
                                        ))}
                                    </div>

                                    <p className="text-muted small flex-grow-1">
                                        {product.description}
                                    </p>

                                    <div className="mt-auto">
                                        <div className="small text-muted">
                                            Stock: {product.stock}
                                        </div>

                                        <h5 className="fw-bold text-primary mt-2">
                                            Rp {Number(product.price).toLocaleString()}
                                        </h5>

                                        <Link
                                            to={`/form-order/${product.id}`}
                                            className="btn btn-dark w-100 mt-2 rounded-3"
                                        >
                                            Order
                                        </Link>
                                    </div>

                                </div>
                            </div>
                        </div>

                    ))}

                </div>
            </div>
        </>
    )
}