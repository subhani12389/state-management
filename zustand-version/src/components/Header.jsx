import useAppStore from "../store/useAppStore";

import useRenderCount from "../hooks/useRenderCount";

export default function Header() {
  const renders = useRenderCount();

  const cartItems = useAppStore(
    (state) => state.cart.items
  );

  const user = useAppStore(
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
          {cartItems.length}
        </p>

        <small data-testid="render-count">
          Renders: {renders}
        </small>
      </div>
    </header>
  );
}