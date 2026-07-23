import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { useSearchParams } from "react-router-dom";
const LandingPage = () => {
  let[apidata,setApidata]=useState([])
  let fetchApi=async()=>{
   let response=await axios.get(`http://localhost:4000/products`)
   setApidata(response.data)
  }
  useEffect(()=>{
    fetchApi()
  },[])
  let navigate=useNavigate()
  let viewMore=(id)=>{
    navigate(`/viewmore/${id}`)
  }

  //todo:filter categories
  let[filteredArray,setFilteredArray]=useState([])
  useEffect(()=>{
    setFilteredArray(apidata)
  },[apidata])
  
  let allCategories=["All","men's clothing","jewelery","electronics","women's clothing"]
  let handelCategoryButton = (e) => {
    let btnName = e.target.innerText;

    if (btnName === "All") {
        setFilteredArray(apidata);
    } else {
        let res = apidata.filter(
            ele => ele.category === btnName
        );
        setFilteredArray(res);
    }
  }

  let [searchParams] = useSearchParams()

  let search = searchParams.get("search") || ""

  let searchedProducts = filteredArray.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  )
  return (
    <>
      <div className="products">
        <div className="category">
          <ul>
            {/* <li><button onClick={handelCategoryButton}>men's clothing</button></li>
            <li><button onClick={handelCategoryButton}>jewelery</button></li>
            <li><button onClick={handelCategoryButton}>electronics</button></li>
            <li><button onClick={handelCategoryButton}>women's clothing</button></li> */}
            {allCategories.map((ele,index)=>{
              return(
                <li key={index}>
                  <button onClick={handelCategoryButton}>{ele}</button>
                </li>
              )
            })}
          </ul>
        </div>
      <div className="container">

          {
            searchedProducts.length === 0 ?

              <h2>No Products Found</h2>

              :

              searchedProducts.map((ele) => {

                let { id, title, image, price } = ele

                return (

                  <div className="card" key={id}>

                    <div className="image">
                      <img src={image} alt={title} />
                    </div>

                    <div className="title">
                      {title}
                    </div>

                    <div className="price">
                      ₹ {Math.floor(price * 90)}.00/-
                    </div>

                    <div className="btn">
                      <button onClick={() => viewMore(id)}>
                        View More
                      </button>
                    </div>

                  </div>

                )

              })

          }

        </div>

      </div>
    </>
  )
}

export default LandingPage
