import { Navigate, Route, Routes } from "react-router-dom";
import { CatalogView } from "../componentes/CatalogView"
import { CartView } from "../componentes/CartView"

export const CartRoutes = ({handlerAddProductCart, cartItems, handlerDeleteProductCart}) => {


    return (
        <Routes>
            <Route
                path="catalog"
                element={<CatalogView handler={handlerAddProductCart}></CatalogView>} />

            <Route path="cart" element={(
                cartItems?.length <= 0 ?
                    <div className="alert alert-warning"> No hay productos en el carrito!</div>
                    :
                    (
                        <div className="my-4 w50">
                            <CartView items={cartItems} handlerDelete={handlerDeleteProductCart} />
                        </div>
                    ))} />

            <Route path="/" element={<Navigate to={'/catalog'} />} />

        </Routes>

    )
}
