"use client";

import { useEffect } from "react";

export default function WorksRedirect() {
  useEffect(() => {
    window.location.replace("/#works");
  }, []);

  return (
    <main style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#d8d3c9", color: "#24231f" }}>
      <a href="/#works">正在前往作品展示</a>
    </main>
  );
}
