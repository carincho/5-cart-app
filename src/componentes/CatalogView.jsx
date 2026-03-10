import { useState, useEffect } from "react";
import { getProducts } from "../services/productService";
import { ProductCardView } from "./ProductCardView";

//ESTA CLASE SE CAMBIA AL CONECTAR CON BACKEND POR EL CAMBIO EN LA FUNCION GETPRODUCTOS
//El useEffect no se puede usar con funciones asincronas, por eso se crea una función asincrona dentro del useEffect para llamar a getProducts, que es asincrona, y luego se llama a esa función asincrona dentro del useEffect.
export const CatalogView = ({ handler }) => {

    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    const findAll = async () => {

        const prods = await getProducts();
        setProducts(prods);
        setIsLoading(false);
    }

    useEffect(

        () => {
            findAll();//Aqui es la nueva función asincrona que se llama dentro del useEffect para obtener los productos y actualizar el estado.
        }, []

    );

    return (

        <>
            {
                isLoading && <div className="alert alert-info">Cargando productos...</div>
            }
            <div className="row">
                {products.map(p => (

                    <div className="col-4 my-2" key={p.id}>
                        <ProductCardView
                            handler={handler}
                            id={p.id}
                            name={p.name}
                            description={p.description}
                            price={p.price} />
                    </div>

                ))}




            </div>

        </>
    )
}