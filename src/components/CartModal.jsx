import React, { useEffect } from "react";
import CartProduct from "./CartProduct";
import { useNavigate } from "react-router-dom";

export default function CartModal({
  cart,
  addToCart,
  minusCartProduct,
  deleteCartProduct,
  clearCart,
}) {
  const navigate = useNavigate();
  const fullPrice = cart.reduce((total, product) => {
    return total + product.price * product.count;
  }, 0);
  const totalCount = cart.reduce((total, product) => {
    return total + product.count;
  }, 0);

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, []);

  function handleKeyDown(event) {
    if (event.key === "Escape") {
      closeModal();
    }
  }

  function closeModal() {
    navigate(-1);
  }

  function handleOverlay(event) {
    if (event.target === event.currentTarget) {
      closeModal();
    }
  }

  return (
    <div className="modal" onClick={handleOverlay}>
      <div className="modal__container">
        <div className="modal__top">
          <h1>Product Cart</h1>
          <div className="modal__row">
            <button className="product-page__back" onClick={clearCart}>
              Clear Cart
            </button>
            <button onClick={closeModal} className="modal__close">
              x
            </button>
          </div>
        </div>
        <div className="modal__body">
          {cart.map((product) => (
            <CartProduct
              addToCart={addToCart}
              key={product.id}
              product={product}
              minusCartProduct={minusCartProduct}
              deleteCartProduct={deleteCartProduct}
            />
          ))}
        </div>
        {cart.length === 0 && <p>Cart Empty...</p>}
        <div className="modal__bottom">
          <h2>
            {totalCount} Products, Full Price: $ {fullPrice.toFixed(2)}
          </h2>
          <button className="btn btn--primary">Buy</button>
        </div>
      </div>
    </div>
  );
}
