import { useState, useEffect } from "react";
import { useFetch } from "../hooks/useFetch";
import "./ProductList.css"

export const ProductList = () => {
    const {getProducts} = useFetch();

    const [products, setProducts] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            const result = await getProducts();
            if (result.ok) {
                setProducts(result.data);
            } else {
                setProducts([]);
            }
        };

        fetchData();
    }, []);

    return (
        <>
            {products.length > 0 ? (
                products.map((product) => {
                    return (
                        <div key={product.id} className='product-card'>
                            <p>[{product.name}]: {product.description} {'=>'} {product.price}$</p>
                            <div>
                                <img src={product.imageurl} alt={product.description}/>
                            </div>
                        </div>
                    );
                })
            ) : (
                <p>No hay productos.</p>
            )}
        </>
    );
} 