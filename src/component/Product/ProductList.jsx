import { useContext } from "react";
import { CartContext } from "../Cart/CartContext";

const products = [
    { id: 1, name: "Premium Running Shoes", price: 2000 },
    { id: 2, name: "Leather Messenger Bag", price: 1500 },
    { id: 3, name: "Wireless Headphones", price: 3499 },
    { id: 4, name: "Smart Watch Elite", price: 5999 },
    { id: 5, name: "Minimalist Desk Lamp", price: 899 },
    { id: 6, name: "Mechanical Keyboard", price: 4200 }
];

export default function ProductList() {
    const { dispatch } = useContext(CartContext);

    return (
        <div className="products-section">
            <h2 style={{marginTop: 0, marginBottom: "24px", fontSize: "24px"}}>Featured Products</h2>
            <div className="products-container">
                {products.map(product => (
                    <div className="product-card" key={product.id}>
                        <div>
                            <h3 className="product-name">{product.name}</h3>
                            <p className="product-price">₹{product.price.toLocaleString()}</p>
                        </div>
                        <button
                            className="btn btn-primary"
                            onClick={() =>
                                dispatch({ type: "ADD_TO_CART", payload: product })
                            }
                        >
                            Add to Cart
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
