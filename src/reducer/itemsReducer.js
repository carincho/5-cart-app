/*
 *Por convencion el archivo debe llevar el sufijo reducer 
 *  la funcion reducer lleva dos argumentos state y action
 * Siempre debe llevar un switch 
 * 
 *  El action tiene un valor conocido como payload en este caso sera el objeeto producto
 * 
 * action tiene dos atributos el tipo y el objeto  que enviaremos al reducer
 */

import { AddProductCart, DeleteProductCart, UpdateQuantityProductCart } from "./itemsActions";

export const itemsReducer = (state = [], action) =>{
    
    switch (action.type) {
        case AddProductCart:
            
            return [
                ...state,
            {
                product: action.payload,
                quantity: 1,
            }
            ];
        case UpdateQuantityProductCart:
            
            return state.map(i => {

                    if (i.product.id === action.payload.id) {
                         return {
                        ...i,
                        quantity: i.quantity + 1,
                    };
                        // i.quantity = i.quantity + 1;
                    }

                    // return i;//Devuelve el objeto map
                    //Retornamos una nueva instancias
                   return i;

                });
        case DeleteProductCart:
            
            return state.filter(i => i.product.id !== action.payload);
    
        default:
            return state;
    }

}