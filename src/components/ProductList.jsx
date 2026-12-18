import { useProducts } from "../hooks/useProducts";
import "./ProductList.css"

export const ProductList = ({editable=false}) => {
    const {products, removeProduct} = useProducts();

    /*const handleEdit = async (id) => {
        
    }*/

    const handleDelete = async (id) => {
        const result = await removeProduct(id);
        if (result.ok) {
            setProducts((prev)=>{
                return prev.filter(((product)=>{return product.id !== id}));
            });
        }
    }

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
                            {editable && (
                                <>
                                    {/*<button onClick={()=>handleEdit(product.id)}>Editar</button>*/}
                                    <button onClick={()=>handleDelete(product.id)}>Eliminar</button>
                                </>
                            )}
                        </div>
                    );
                })
            ) : (
                <p>No hay productos.</p>
            )}
        </>
    );
} 