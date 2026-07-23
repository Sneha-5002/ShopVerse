import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import logo from "../assets/logo.png";
import { toast } from "react-toastify";
const Header = () => {

    let navigate = useNavigate();
    let user = JSON.parse(
    localStorage.getItem("loggedInUser")
);

    // Read search query from URL
    let [searchParams] = useSearchParams();

    const [search, setSearch] = useState("");

    // Keep input synced with URL
    useEffect(() => {
        setSearch(searchParams.get("search") || "");
    }, [searchParams]);

    let visitToCartItems = () => {
        navigate("/cartitems");
    };

    let handleLiveSearch = (e) => {

        let value = e.target.value;

        setSearch(value);

        navigate(`/?search=${value}`);
    };

    return (
        <>
            <div className="header-part">

                <div
                    className="logo"
                    onClick={() => navigate('/')}
                >
                    <img src={logo} alt="Shopverse Logo" />
                </div>

                <div className="search">

                    <form onSubmit={(e) => e.preventDefault()}>

                        <input
                            type="search"
                            placeholder="Search Products..."
                            value={search}
                            onChange={handleLiveSearch}
                        />

                        <button type="button">
                            SEARCH
                        </button>

                    </form>

                </div>

                <div className="btns">

    {
        user ?

        <>
            <button className="login"> Hi, {user.name}</button>

            <button
                className="cart"
                onClick={() => {

                    localStorage.removeItem("loggedInUser");

                    toast.success("Logged Out");

                    navigate("/login");

                    window.location.reload();

                }}
            >
                Logout
            </button>
        </>

        :

        <>
            <button
                className="login"
                onClick={() => navigate("/login")}
            >
                LOGIN
            </button>

            <button
                className="cart"
                onClick={visitToCartItems}
            >
                CART
            </button>
        </>
    }

</div>

            </div>
        </>
    );
};

export default Header;