

export const getProducts = async () => {

    // fetch es proprio de js, es una función que hace peticiones a un servidor, recibe la url del recurso al que queremos acceder
    //Regresa un objeto de tipo promesa, que es un objeto que representa la eventual finalización o fracaso de una operación asincrónica y su valor resultante.
    //Se utiliza el awain para obtener el resultado de la promesa, es decir, el resultado de la operación asincrónica, en este caso, la respuesta del servidor a la petición fetch.
    //Para await se requiere una función asincrónica, por eso se declara la función getProducts como async.
    //Todo lo que es promesa tiene de un delay tarda en demorar
    const response = await fetch("http://localhost:8080/products")
    const products = await response.json();


    return products;
}

export const calculateTotal = (items) => {

    return items.reduce((acumulator, item) => acumulator + item.product.price * item.quantity

        , 0);
}