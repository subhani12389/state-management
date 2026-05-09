import {
  useSelector,
  useDispatch
} from "react-redux";

import {
  removeFromCart
} from "../store/cartSlice";

import useRenderCount from "../hooks/useRenderCount";

export default function CartSidebar() {
  const renders = useRenderCount();

  const items = useSelector(
    (state) => state.cart.items
  );

  const dispatch = useDispatch();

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
        items.map((item, index) => (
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
                dispatch(
                  removeFromCart(index)
                )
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