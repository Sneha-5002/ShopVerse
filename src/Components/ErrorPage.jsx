import React from 'react'
import { useNavigate } from 'react-router-dom'

const ErrorPage = () => {

    let navigate = useNavigate()

    return (
        <>
            <div className="error-page">

                <div className="error-card">

                    <h1>404</h1>

                    <h2>Page Not Found</h2>

                    <p>
                        Oops! The page you are looking for doesn't exist.
                    </p>

                    <button onClick={() => navigate('/')}>
                        Back To Home
                    </button>

                </div>

            </div>
        </>
    )
}

export default ErrorPage