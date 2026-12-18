import { ProductList } from "../../components/ProductList";
import { useProducts } from "../../hooks/useProducts";

export const CreateProductsPage = () => {
    const {addProduct} = useProducts();

    const handleCreateProduct = async (event) => {
        event.preventDefault();
            
        try {
            await addProduct(new FormData(event.target));
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <>
            <form onSubmit={handleCreateProduct}>
                <input type="text" name="name" required placeholder="nombre"/>
                <input type="text" name="description" required placeholder="descripcion"/>
                <input type="number" name="price" required placeholder="precio"/>
                <input type="file" name="image" accept="image/png,image/jpg,image/webp,.png,.jpg,.webp" required />
                <input type="submit" value="Crear"/>
            </form>
            <ProductList editable={true} />
        </>
    );
}