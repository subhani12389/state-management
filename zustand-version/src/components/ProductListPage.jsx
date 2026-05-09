import products from "../data/products";

import ProductCard from "./ProductCard";

import useRenderCount from "../hooks/useRenderCount";

export default function ProductListPage() {
  const renders = useRenderCount();

  return (
    <div style={{ padding: "20px" }}>
      <h2>Products</h2>

      <small data-testid="render-count">
        Renders: {renders}
      </small>

      {
        products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))
      }
    </div>
  );
}