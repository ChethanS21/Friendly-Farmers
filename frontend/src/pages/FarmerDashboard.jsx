import React, { useState, useContext } from "react";
import { ShopContext } from "../context/ShopContext";

const FarmerDashboard = () => {
    const { products, addProduct, removeProduct, farmerName } = useContext(ShopContext);
    const [productData, setProductData] = useState({
        name: "",
        price: "",
        description: "",
    });

    const handleInputChange = (e) => {
        setProductData({ ...productData, [e.target.name]: e.target.value });
    };

    const handleAddProduct = (e) => {
        e.preventDefault();
        addProduct({
            ...productData,
            farmer: farmerName, // Add farmer's name to product data
        });
        setProductData({ name: "", price: "", description: "" }); // Clear the form
    };

    return (
        <div className="p-5">
            <h1 className="text-2xl font-bold mb-5">Farmer Dashboard</h1>

            {/* Add Product Form */}
            <form onSubmit={handleAddProduct} className="mb-10">
                <h2 className="text-xl font-bold mb-4">Add New Product</h2>
                <input
                    type="text"
                    name="name"
                    placeholder="Product Name"
                    value={productData.name}
                    onChange={handleInputChange}
                    className="w-full p-2 border mb-4"
                    required
                />
                <input
                    type="number"
                    name="price"
                    placeholder="Product Price"
                    value={productData.price}
                    onChange={handleInputChange}
                    className="w-full p-2 border mb-4"
                    required
                />
                <textarea
                    name="description"
                    placeholder="Product Description"
                    value={productData.description}
                    onChange={handleInputChange}
                    className="w-full p-2 border mb-4"
                    required
                />
                <button
                    type="submit"
                    className="bg-green-500 text-white px-4 py-2 rounded">
                    Add Product
                </button>
            </form>

            {/* Product List */}
            <div>
                <h2 className="text-xl font-bold mb-4">Your Products</h2>
                {products && products.length > 0 ? (
                    <ul className="space-y-4">
                        {products.map((product, index) => (
                            <li
                                key={index}
                                className="p-4 border rounded flex justify-between items-center">
                                <div>
                                    <h3 className="font-bold">{product.name}</h3>
                                    <p>Price: ₹{product.price}</p>
                                    <p>Description: {product.description}</p>
                                    <p>Farmer: {product.farmer}</p>
                                </div>
                                <button
                                    onClick={() => removeProduct(index)}
                                    className="bg-red-500 text-white px-4 py-2 rounded">
                                    Remove
                                </button>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p>No products added yet.</p>
                )}
            </div>
        </div>
    );
};

export default FarmerDashboard;
