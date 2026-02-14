/*
por convencion comienza con el prefijo use
*/
import { useReducer, useEffect } from "react"
import { itemsReducer } from "../reducer/itemsReducer";
import { AddProductCart, DeleteProductCart, UpdateQuantityProductCart } from "../reducer/itemsActions";

const initialCartItems = JSON.parse(sessionStorage.getItem('cart')) || [];
export const useItemsCart = () => {

    const [cartItems, dispatch] = useReducer(itemsReducer, initialCartItems);

    useEffect(() => {

        sessionStorage.setItem('cart', JSON.stringify(cartItems));

    }, [cartItems]);

    const handlerAddProductCart = (product) => {

        const hasItem = cartItems.find(item => item.product.id === product.id);

        if (hasItem) {

            //Toda esta pieza de codigo es para usar useState
            // setCartItems([

            //     ...cartItems.filter(i => i.product.id !== product.id),
            //     {
            //         product,
            //         quantity: hasItem.quantity + 1
            //     }
            // ])
            // setCartItems(

            //     cartItems.map(i => {

            //         if (i.product.id === product.id) {
            //             i.quantity = i.quantity + 1;
            //         }

            //         return i;//Devuelve el objeto map

            //     })
            // )
            //Toda esta pieza de codigo es para usar useState

            dispatch({

                type: UpdateQuantityProductCart,
                payload: product//Payload es el objeto que vamos a enviar a esta acciones decir UpdateQuantityProductCart

            });

        } else {

            dispatch({
                type: AddProductCart,
                payload: product,

            });

            //Esto es usando useState
            // setCartItems([...cartItems,
            // {
            //     product,
            //     quantity: 1,
            // }
            // ]);
            //Esto es usando useState
        }



    }

    const handlerDeleteProductCart = (id) => {

        dispatch({
            type: DeleteProductCart,
            payload: id,

        });

        // setCartItems([

        //     ...cartItems.filter(i => i.product.id !== id)
        // ]);


    }

    return {
        cartItems,
        handlerAddProductCart,
        handlerDeleteProductCart,

    }
}