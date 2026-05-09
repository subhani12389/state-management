import { useSelector } from "react-redux";

import useRenderCount from "../hooks/useRenderCount";

export default function Header() {
  const renders = useRenderCount();

  const items = useSelector(
    (state) => state.cart.items
  );

  const user = useSelector(
    (state) => state.user
  );

  return (
    <header
      style={{
        padding: "20px",
        background: "#222",
        color: "white",
        display: "flex",
        justifyContent: "space-between"
      }}
    >
      <h1>Shopping Cart</h1>

      <div>
        <p>User: {user.name}</p>

        <p>
          Cart Items:
          {items.length}
        </p>

        <small data-testid="render-count">
          Renders: {renders}
        </small>
      </div>
    </header>
  );
}