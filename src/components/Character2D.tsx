import { useEffect } from "react";
import gsap from "gsap";
import "./styles/Character2D.css";

const Character2D = () => {
  useEffect(() => {
    gsap.to(".character-2d-image", {
      y: -20,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
    });
  }, []);

  return (
    <div className="character-2d-container">
      <img src="/developer_2d.png" alt="Developer Character" className="character-2d-image" />
    </div>
  );
};

export default Character2D;
