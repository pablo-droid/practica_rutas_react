import { useState, useEffect } from "react";
import { useFetch } from "../hooks/useFetch";
import { ProductsContext } from "./ProductsContext";

export const ProductsProvider = ({ children }) => {
    const { getProducts, createProduct, deleteProduct, isLoading } = useFetch();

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

    const addProduct = async (form) => {
        try {
            const result = await createProduct(form);
            if (result.ok) {
                setProducts((prev) => { return [...prev, result.data] });
            }
            return result;
        } catch (error) {
            console.log(error);
        }
    }

    const removeProduct = async (id) => {
        try {
            const result = await deleteProduct(id);
            if (result.ok) {
                setProducts((prev) => {
                    return prev.filter(((product) => { return product.id !== id }));
                });
            }
            return result;
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <ProductsContext.Provider value={{ products, addProduct, removeProduct, isLoading }}>
            {children}
        </ProductsContext.Provider>
    );
}