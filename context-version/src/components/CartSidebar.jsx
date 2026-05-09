import { useContext } from "react";

import { CartContext } from "../context/CartContext";

import useRenderCount from "../hooks/useRenderCount";

export default function CartSidebar() {
  const renders = useRenderCount();

  const { state, dispatch } =
    useContext(CartContext);

  return (
    <div
      style={{
        padding: "20px",
        borderLeft: "2px solid black"
      }}
    >
      <h2>Cart</h2>

      <small data-testid="render-count">
        Renders: {renders}
      </small>

      {
        state.items.map((item, index) => (
          <div
            key={index}
            style={{
              marginTop: "10px",
              borderBottom: "1px solid gray"
            }}
          >
            <p>{item.name}</p>

            <p>₹{item.price}</p>

            <button
              onClick={() =>
                dispatch({
                  type: "REMOVE_FROM_CART",
                  payload: index
                })
              }
            >
              Remove
            </button>
          </div>
        ))
      }
    </div>
  );
}