import React, { useContext } from "react";
import { CartContext } from "../Cart/CartContext";

export default function Cart() {
    const { state, dispatch } = useContext(CartContext);

    return (
        <div className="cart-section">
            <h2 className="cart-header">Your Cart</h2>

            {state.items.length === 0 ? (
                <div className="empty-cart-msg">Your cart is empty.</div>
            ) : (
                <>
                    <div className="cart-items-container">
                        {state.items.map(item => (
                            <div className="cart-item" key={item.id}>
                                <div className="cart-item-details">
                                    <h4 className="cart-item-name">{item.name}</h4>
                                    <p className="cart-item-price">₹{(item.price * item.qty).toLocaleString()}</p>
                                </div>
                                <div className="cart-item-actions">
                                    <div className="qty-controls">
                                        <button className="btn-qty" onClick={() => dispatch({ type: 'DECREMENT', payload: item.id })}>-</button>
                                        <span className="item-qty-val">{item.qty}</span>
                                        <button className="btn-qty" onClick={() => dispatch({ type: 'ADD_TO_CART', payload: item })}>+</button>
                                    </div>
                                    <button
                                        className="btn-remove"
                                        title="Remove item"
                                        onClick={() => dispatch({ type: "REMOVE_FROM_CART", payload: item.id })}
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="cart-total-row">
                        <span className="cart-total-label">Subtotal</span>
                        <span className="cart-total-value">₹{state.total.toLocaleString()}</span>
                    </div>

                    <button 
                        className="btn btn-danger" 
                        style={{ width: '100%' }}
                        onClick={() => dispatch({ type: "CLEAR_CART" })}
                    >
                        Empty Cart
                    </button>
                    
                    <button 
                        className="btn btn-success" 
                        style={{ width: '100%', marginTop: '12px' }}
                        onClick={() => alert(`Order placed for ₹${state.total.toLocaleString()}!`)}
                    >
                        Checkout Route
                    </button>
                </>
            )}
        </div>
    );
}
