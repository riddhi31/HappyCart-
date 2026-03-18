import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import Cart from "./Cart/Cart";
import { CartProvider } from "./Cart/CartContext";
import ProductList from "./Product/ProductList";

const Home = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const isAuthenticated = localStorage.getItem("isAuthenticated");
        if (!isAuthenticated) {
            navigate("/login");
        }
    }, [navigate]);

    return (
        <div>
            <Header />
            <main className="home-main">
                <CartProvider>
                    <div className="store-layout">
                        <ProductList />
                        <Cart />
                    </div>
                </CartProvider>
            </main>
        </div>
    );
};

export default Home;
