import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

export default function EditProductsAdmin() {
    const { id } = useParams()
    const [product, setProduct] = useState({})
    const [tags, setTags] = useState([]);
    const [selectedTags, setSelectedTags] = useState([])

    const [name, setName] = useState("")
    const [description, setDescription] = useState("")
    const [price, setPrice] = useState(0)
    const [stock, setStock] = useState(0)
    const [image, setImage] = useState(null)
    const [previewImage, setPreviewImage] = useState(null)

    const navigate = useNavigate();

    async function handleForm(e) {
        e.preventDefault()
        const formData = new FormData();
        formData.append("name", name);
        formData.append("description", description);
        formData.append("price", price);
        formData.append("stock", stock);
        formData.append("_method", "PUT")
        if(image) {

            formData.append("image", image);
        }
        selectedTags.forEach(tag => {
            formData.append("tags[]", tag)
        });


        try {
            const response = await axios.post(`http://localhost:8000/api/admin/product/${id}`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data",

                }
            })
            navigate("/admin/products")
        } catch (error) {

        }
    }

    async function getTags() {
        try {
            const response = await axios.get("http://localhost:8000/api/admin/tag")
            setTags(response.data)
        } catch (error) {

        }
    }

    async function getProductById() {
        try {
            const response = await axios.get(`http://localhost:8000/api/admin/product/${id}`);
            const data = response.data;
            setProduct(data);
            setName(data.name)
            setDescription(data.description)
            setPrice(data.price)
            setStock(data.stock)
            const idTags = data.tag?.map(tag => tag.id.toString());
            setSelectedTags(idTags)
        } catch (error) {

        }
    }

    function handleTag(e) {
        const value = e.target.value;
        if (e.target.checked) {
            setSelectedTags(prev => [...prev, value]);
        } else {
            setSelectedTags(prev => prev.filter(tag => tag !== value))
        }
    }

    useEffect(() => {
        getTags()
        getProductById()
        
        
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

                            <h3 className="">Edit Products</h3>
                            <div className="card-body">

                                <form onSubmit={handleForm}>
                                    <div className="mb-3">
                                        <label htmlFor="" className="form-label fw-bold text-start">Name Product</label>
                                        <input onChange={(e) => setName(e.target.value)} defaultValue={name} type="text" placeholder="Input Name Product" className="form-control" />
                                    </div>

                                    <div className="mb-3">
                                        <label htmlFor="" className="form-label fw-bold text-start">Description Product</label>
                                        <textarea defaultValue={product?.description} onChange={(e) => setDescription(e.target.value)} className="form-control" />
                                    </div>

                                    <div className="mb-3">
                                        <label htmlFor="" className="form-label fw-bold text-start">Price Product</label>
                                        <input defaultValue={product?.price} onChange={(e) => setPrice(e.target.value)} type="number" className="form-control" />
                                    </div>

                                    <div className="mb-3">
                                        <label htmlFor="" className="form-label fw-bold text-start">Stock Product</label>
                                        <input defaultValue={product?.stock} onChange={(e) => setStock(e.target.value)} type="number" className="form-control" />
                                    </div>

                                    <div className="mb-3">
                                        <label htmlFor="" className="form-label fw-bold text-start">Image Product</label>
                                        <input onChange={(e) => {
                                            setImage(e.target.files[0])
                                            if (e.target.files[0]) {
                                                setPreviewImage(URL.createObjectURL(e.target.files[0]))
                                            }
                                        }} type="file" className="form-control" />

                                        <div className="mt-3 mb-3 d-flex gap-5">

                                        <div>
                                                <h6>Last Image: </h6>
                                            <img src={`http://localhost:8000/storage/${product.image}`} className="img-thumbnail" style={{ width: "200px" }} alt="" />
                                        </div>
                                        {previewImage && (

                                            <div >
                                                <h6>Preview: </h6>
                                                <img src={previewImage} className="img-thumbnail" style={{ width: "200px" }} alt="" />
                                            </div>
                                        )}
                                        </div>


                                    </div>

                                    <div className="mb-3">
                                        <label htmlFor="" className="form-label fw-bold text-start">Tags</label>

                                        {tags.map((tag, index) => (

                                            <div key={index} className="form-check">
                                                <input checked={selectedTags.includes(tag.id.toString())} onChange={handleTag} type="checkbox" className="form-check-input" value={tag.id} />
                                                <label htmlFor="" className="form-check-label">{tag.tag}</label>
                                            </div>
                                        ))}


                                    </div>



                                    <button type="submit" className="btn btn-primary">Submit</button>
                                </form>
                            </div>

                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}