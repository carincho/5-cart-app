
import { useItemsCart } from "./hooks/useItemsCart"

import { NavBar } from "./componentes/NavBar";
import { CartRoutes } from "./routes/CartRoutes";



// const initialCartItems = [

//     // {
//     //     product: {
//     //         id: 1,
//     //         name: 'Teclado Mecanico RGB',
//     //         description: 'Teclado Mecánico con luces RGB switches cherry red',
//     //         price: 1000
//     //     },
//     //     quantity: 0,
//     //     total: 0
//     // }
// ]
export const CartApp = () => {
    // const [cartItems, setCartItems] = useState(initialCartItems);
    const { cartItems, handlerAddProductCart, handlerDeleteProductCart } = useItemsCart();



    return (
        <>
            <NavBar />

            <div className="container my-4">
                <h3>Cart App</h3>
                <CartRoutes cartItems = {cartItems}
                handlerAddProductCart  = {handlerAddProductCart}
                handlerDeleteProductCart = {handlerDeleteProductCart}/>

            </div>

        </>
    )

}