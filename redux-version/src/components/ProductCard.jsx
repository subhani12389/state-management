import { useDispatch } from "react-redux";

import { addToCart } from "../store/cartSlice";

import useRenderCount from "../hooks/useRenderCount";

export default function ProductCard({
  product
}) {
  const renders = useRenderCount();

  const dispatch = useDispatch();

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

      <button
        onClick={() =>
          dispatch(
            addToCart({
              productId: product.id,
              name: product.name,
              quantity: 1,
              price: product.price
            })
          )
        }
      >
        Add To Cart
      </button>

      <br />

      <small data-testid="render-count">
        Renders: {renders}
      </small>
    </div>
  );
}