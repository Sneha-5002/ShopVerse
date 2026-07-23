import React, { useEffect, useState } from 'react'
import { useNavigate,useParams } from 'react-router-dom'
import axios from 'axios'
import { toast } from "react-toastify";

const ViewMore = () => {
    let params=useParams()
    let productId=params.id
    let navigate = useNavigate();
    let[oneProduct,setOneProduct]=useState({})
    let fetchApi=async()=>{
        let respose=await axios.get(`http://localhost:4000/products/${productId}`)
        setOneProduct(respose.data)
    }
    useEffect(()=>{
        fetchApi()
    },[])
    let{id,title,price,description,category,image,rating}=oneProduct
    let closeCard=()=>{
        navigate('/')
    }
    //todo:logic to delete the product
    let handelDelete=async()=>{
        // fetch(`http://localhost:4000/products`,{
        //     method:'POST',
        //     headers:{'content-type':'application/json'},
        //     body:JSON.stringify(objectName)
        // })

        // axios.post('url',ObjectName)
        let bool=window.confirm(`Do you want to delete this product??`)
        if(bool){
            await axios.delete(`http://localhost:4000/products/${productId}`)
            toast.error(`Product Is Deleted`)
            navigate('/')
        }
        else{
            // alert(`product is not deleted`)
            toast.success(`Product is not deleted`)
        }
    }
    //todo:logic to add item to cart
    // let addToCart=()=>{
    //     let bool=window.confirm(`do you want to add this product to cart`)
    //     if(bool){
    //         axios.post(`http://localhost:4000/cartitems`,oneProduct)        
    //     }else{
    //         window.alert(`product is not added`)
    //     }
    // }
    let addToCart = async () => {

    try {

        // Step 1: Get all cart items
        let response = await axios.get("http://localhost:4000/cartitems");
        let cartItems = response.data;

        // Step 2: Check if the product already exists
        let existingProduct = cartItems.find(
            item => item.id === oneProduct.id
        );

        // Step 3: If it exists, increase quantity
        if (existingProduct) {

            let updatedProduct = {
                ...existingProduct,
                quantity: existingProduct.quantity + 1
            };

            await axios.put(
                `http://localhost:4000/cartitems/${oneProduct.id}`,
                updatedProduct
            );

            toast.success("Product quantity updated in cart");
        }

        // Step 4: Otherwise, add a new product
        else {

            let newProduct = {
                ...oneProduct,
                quantity: 1
            };

            await axios.post(
                "http://localhost:4000/cartitems",
                newProduct
            );

            toast.success("Product added to cart");
        }

    } catch (err) {

        console.log(err);
        toast.error("Unable to add product to cart");

    }

}
  return (
    <>
    <div className="viewmore-card">
        <div className="container">
            <button className="close-btn" onClick={closeCard}>
                ✖
            </button>
            <div className="left">
                <img src={image} alt={title} />
            </div>
            <div className="right">
                 <h1>{title}</h1>

                <h2 className="price">₹ {Math.floor(price * 90)}.00/-</h2>

                <h3 className="category">
                    Category : {category}
                </h3>

                <p className="description">
                    {description}
                </p>

                <div className="rating">
                    ⭐ {rating?.rate} ({rating?.count} Reviews)
                </div>

                <div className="buttons">
                    <button className="cart" onClick={addToCart}>Add To Cart</button>
                    <button className="delete" onClick={handelDelete}>Delete</button>
                </div>

            </div>
        </div>
    </div>
    </>
  )
}

export default ViewMore
