import { useLayoutEffect } from "react";
import { createRoot } from "react-dom/client";
import LandingPage from "./LandingPage";
import "./app.css";

function syncAppViewportWidthCssVar() {
  if (typeof document === "undefined") return;
  document.documentElement.style.setProperty("--app-vw", `${window.innerWidth}px`);
}

function App() {
  useLayoutEffect(() => {
    syncAppViewportWidthCssVar();
    window.addEventListener("resize", syncAppViewportWidthCssVar);
    return () => window.removeEventListener("resize", syncAppViewportWidthCssVar);
  }, []);

  return (
    <div className="w-full min-w-0 bg-[#f5efe1]">
      <LandingPage xlTextZoom={1} />
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
