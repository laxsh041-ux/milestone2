
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export const ProductDetails = ({ cartItems, setCartItems }) => {

    let [product, setProduct] = useState({});
    let params = useParams();

    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/${params.id}`)
            .then(response => response.json())
            .then(data => setProduct(data))
            .catch(error => console.log(error));
    }, [params.id]);

    const addTocart = (product) => {

        let productWithQuality = { ...product, quality: 1 };

        let arr = [...cartItems];

        arr.push(productWithQuality);

        setCartItems(arr);

    };

    return (
        <>
            <div className="pdetails">

                <img src={product.image} alt="no image" />

                <p className="title">{product.title}</p>

                <p>{product.description}</p>

                <p>Price: {product.price}</p>

                <p>Rating: {product.rating?.rate}</p>

                <p>Count: {product.rating?.count}</p>

                <p>
                    <input
                        type="button"
                        value="Add to Cart"
                        onClick={() => addTocart(product)}
                        disabled={cartItems.some(item => item.id === product.id)}
                    />
                </p>

            </div>
        </>
    );
};
