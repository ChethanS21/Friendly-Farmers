import React, { useContext, useEffect ,useState } from "react"; // Import useContext here
import { ShopContext } from "../context/ShopContext";
import Title from './Title';
import ProductItem from "./ProductItem";



const Freshitems = () => {

    const { products } = useContext(ShopContext); // Now useContext should work
    const [freshProducts,setFreshProducts] = useState([]);

    useEffect(()=>{
        setFreshProducts(products.slice(0,10));
    },[products])

    return (
        <div className="my-10">
            <div className="text-center py-8 text-3xl">
                <Title text1={"FRESH"} text2={"PRODUCTS"} />
                <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">
                Freshness You Can Taste, Straight from the Source Where Every Crop Tells a Story of Care
                </p>
            </div>
            {/* You can render your products here */}
            {/* Rendering Products */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
                {
                    freshProducts.map((item,index) => (
                        <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price}/>
                    ))
                }
            </div>
        </div>
    );
};

export default Freshitems;
