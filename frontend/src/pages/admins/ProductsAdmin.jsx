import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function ProductsAdmin() {
    const  [products, setProducts] = useState([]);

    async function getAllProducts() {
        try {
            const response = await axios.get("http://localhost:8000/api/admin/product")
            setProducts(response.data)

        } catch (error) {
            
        }
    }

    async function deleteProduct(id) {

        try {
            const response = await axios.delete(`http://localhost:8000/api/admin/product/${id}`);
            getAllProducts();
        } catch (error) {
            
        }
    }


    useEffect(() => {
        getAllProducts()
    }, [])
    return (
        <>
            <div className="position-fixed bg-dark text-white p-3 vh-100" style={{ width: "250px", top: 0, left: 0 }}>
                <h4 className="text-center ">My Dashboard</h4>
                <hr />

                <ul className="nav row text-white">
                    <li className="nav-item">
                        <Link to={"/admin/dashboard"} className="nav-link text-white ">Dashboard</Link>
                    </li>
                    <li className="nav-item">
                        <Link to={"/admin/products"} className="nav-link text-white">Products</Link>
                    </li>
                    <li className="nav-item">
                        <Link to={"/admin/orders"} className="nav-link text-white">Orders</Link>
                    </li>

                </ul>
            </div>


            <div style={{ marginLeft: "250px" }} className="">
                <nav className="navbar shadow-sm bg-light navbar-light px-4 position-fixed" style={{ top: 0, left: 250, right: 0, zIndex: 1000, height: "60px" }}>
                    <div className="navbar-brand">
                        Products
                    </div>

                    <button className=" btn btn-outline-primary">Logout</button>
                </nav>

                <div className="container-fluid  " style={{ marginTop: "80px" }}>
                    <div className="container">
                        <div className="card p-3">
                            <h4>Products List</h4>
                            <div className="text-end mb-2">

                            <Link to={"/admin/products/create"} className="btn btn-lg btn-primary ">Add Product</Link>
                            </div>
                            <table className="table table-striped table-hover align-middle">
                                <thead className="table-dark">
                                    <tr>
                                        <th>No.</th>
                                        <th>Image</th>
                                        <th>Name</th>
                                        <th>Tags</th>
                                        <th>Stock</th>
                                        <th>Price</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>

                                    {products.map((product, index) => (

                                    <tr key={index} className="" >
                                        <td>{index + 1}</td>
                                        <td>
                                            <div>
                                                <img src={`http://localhost:8000/storage/${product.image}`} alt="" style={{maxWidth: 150}} className="img-thumbnail" />
                                            </div>
                                        </td>
                                        <td>{product.name}</td>
                                        <td>
                                            {product.tag?.map((tag, index) => (
                                                <div key={index} className="">

                                                    <span className="badge bg-primary rounded-pill fs-10"># {tag.tag}</span>
                                                </div>
                                            ))}
                                        </td>
                                        <td>{product.stock}</td>
                                        <td>{product.price}</td>
                                        <td>
                                            <Link to={`/admin/products/edit/${product.id}`} className="btn btn-outline-primary me-2">Edit</Link>
                                            <button onClick={() => {
                                                if(confirm("Are you sure?")) {

                                                    deleteProduct(product.id)
                                                }
                                            }} className="btn btn-outline-danger ">Delete</button>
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