import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import "./App.css";

function App() {
  const headingRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      headingRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.5, ease: "bounce.out" }
    );
  }, []);

  return (
    <div className="App">
      <h1 ref={headingRef}>Hello GSAP Animation!</h1>
    </div>
  );
}

export default App;
