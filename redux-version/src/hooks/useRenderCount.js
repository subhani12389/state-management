import { useRef } from "react";

export default function useRenderCount() {
  const renderCount = useRef(1);

  renderCount.current++;

  return renderCount.current;
}