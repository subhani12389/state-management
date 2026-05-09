import { useContext } from "react";

import { CartContext } from "../context/CartContext";

import useRenderCount from "../hooks/useRenderCount";

export default function ProductCard({
  product
}) {
  const renders = useRenderCount();

  const { dispatch } =
    useContext(CartContext);

  function addToCart() {
    dispatch({
      type: "ADD_TO_CART",

      payload: {
        productId: product.id,
        name: product.name,
        quantity: 1,
        price: product.price
      }
    });
  }

  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "15px",
        marginBottom: "10px"
      }}
    >
      <h3>{product.name}</h3>

      <p>₹{product.price}</p>

      <button onClick={addToCart}>
        Add To Cart
      </button>

      <br />

      <small data-testid="render-count">
        Renders: {renders}
      </small>
    </div>
  );
}