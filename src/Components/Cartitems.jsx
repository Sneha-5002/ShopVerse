import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from "react-router-dom";
const Cartitems = () => {

    const [cartItems, setCartItems] = useState([]);

    // Fetch Cart Items
    const fetchCartItems = async () => {
        try {
            const response = await axios.get("http://localhost:4000/cartitems");
            setCartItems(response.data);
        }
        catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchCartItems();
    }, []);

    // Remove Product
    const removeItem = async (id) => {
        await axios.delete(`http://localhost:4000/cartitems/${id}`);
        fetchCartItems();
    };

    // Grand Total
    const totalAmount = cartItems.reduce((total, item) => {
        return total + (Math.floor(item.price * 90) * item.quantity);
    }, 0);

    let increaseQuantity = async (item) => {

    let updatedProduct = {
        ...item,
        quantity: item.quantity + 1
    };

    await axios.put(
        `http://localhost:4000/cartitems/${item.id}`,
        updatedProduct
    );

    fetchCartItems();
};

let decreaseQuantity = async (item) => {

    if (item.quantity > 1) {

        let updatedProduct = {
            ...item,
            quantity: item.quantity - 1
        };

        await axios.put(
            `http://localhost:4000/cartitems/${item.id}`,
            updatedProduct
        );

        fetchCartItems();
    }
};
let navigate = useNavigate();
let placeOrder = async () => {

    let bool = window.confirm(
        "Do you want to place this order?"
    );

    if (!bool) return;

    try {

        // Fetch all cart products
        let response = await axios.get(
            "http://localhost:4000/cartitems"
        );

        let cartProducts = response.data;

        // Save every product into orders
        for (let product of cartProducts) {

    // Remove the existing id
    let { id, ...orderData } = product;

    await axios.post(
        "http://localhost:4000/orders",
        orderData
    );

}

        // Delete every product from cart
        for (let product of cartProducts) {

            await axios.delete(
                `http://localhost:4000/cartitems/${product.id}`
            );

        }

        navigate("/ordersuccess");

    }

    catch(err){

        console.log(err);

    }

}

    return (
        <>
            <div className="cart-page">

                <h1>MY CART</h1>

                {
                    cartItems.length === 0 ?

                        <h2>Your Cart Is Empty</h2>

                        :

                        <>
                            <div className="cart-container">

                                {
                                    cartItems.map((item) => {

                                        const {
                                            id,
                                            title,
                                            image,
                                            price,
                                            quantity
                                        } = item;

                                        return (

                                            <div className="cart-card" key={id}>

                                                <div className="left">

                                                    <img
                                                        src={image}
                                                        alt={title}
                                                    />

                                                </div>

                                                <div className="right">

                                                    <h2>{title}</h2>

                                                    <h3>
                                                        Price :
                                                        ₹ {Math.floor(price * 90)}
                                                    </h3>

                                                    <div className="quantity">

                                                      <button onClick={() => decreaseQuantity(item)}>
        -
                                                       </button>

                                                      <span>{quantity}</span>

                                                      <button onClick={() => increaseQuantity(item)}>
                                                           +
                                                      </button>

                                                    </div>

                                                    <h3>
                                                        Subtotal :
                                                        ₹ {Math.floor(price * 90) * quantity}
                                                    </h3>

                                                    <button className="remove" onClick={() => removeItem(id)}>
                                                      Remove
                                                    </button>

                                                </div>

                                            </div>

                                        );
                                    })
                                }

                            </div>

                            <div className="cart-summary">

                                <h2>Price Details</h2>

                                <h3>Total Items : {cartItems.length}</h3>

                                <h3>Total Amount : ₹ {totalAmount}</h3>

                                <h3>Delivery : FREE</h3>

                                <hr />

                                <h2>Grand Total : ₹ {totalAmount}</h2>

                                <button onClick={placeOrder}> Place Order </button>

                            </div>
                        </>
                }

            </div>
        </>
    );
};

export default Cartitems;