import React from 'react'
import { useNavigate } from 'react-router-dom'

const OrderSuccess = () => {

    let navigate = useNavigate()

    return (
        <>
            <div className="order-success">

                <div className="success-card">

                    <div className="success-icon">
                        ✓
                    </div>

                    <h1>Order Placed Successfully!</h1>

                    <p>
                        Thank you for shopping with <strong>ShopVerse</strong>.
                    </p>

                    <p>
                        Your order has been confirmed and will be processed shortly.
                    </p>

                    <button
                        onClick={() => navigate('/')}
                    >
                        Continue Shopping
                    </button>

                </div>

            </div>
        </>
    )
}

export default OrderSuccess