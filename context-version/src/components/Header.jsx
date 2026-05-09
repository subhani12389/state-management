import { useContext } from "react";

import { CartContext } from "../context/CartContext";

import { UserContext } from "../context/UserContext";

import useRenderCount from "../hooks/useRenderCount";

export default function Header() {
  const renders = useRenderCount();

  const { state: cartState } =
    useContext(CartContext);

  const { state: userState } =
    useContext(UserContext);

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
        <p>User: {userState.name}</p>

        <p>
          Cart Items:
          {cartState.items.length}
        </p>

        <small data-testid="render-count">
          Renders: {renders}
        </small>
      </div>
    </header>
  );
}