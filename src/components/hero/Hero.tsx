import { useEffect, useRef, useState } from "react";
import "./hero.scss";
import Button from "../shared/Button/Button";
import { ArrowRight } from "lucide-react";
export default function Hero() {
  const bannerRef = useRef<HTMLDivElement>(null);

  const [contentAnimation, setContentAnimation] = useState(false);
  const [buttonsAnimation, setButtonsAnimation] = useState(false);
  useEffect(() => {
    requestAnimationFrame(() => {
      bannerRef.current?.classList.add("isVisible");
    });
  }, []);

  useEffect(() => {
    setTimeout(() => setContentAnimation(true), 1000);
    setTimeout(() => setButtonsAnimation(true), 2000);
  }, []);
  return (
    <section ref={bannerRef} className="heroSection">
      <div className="container">
        <div
          className={`hero-content-block ${contentAnimation ? "animate" : ""}`}
        >
          <h1 className="hero-main-title">
            AI-powered{" "}
            <span className="gradient-text-1">Banking & Payment Solutions</span>{" "}
            built for Modern Businesses
          </h1>
          <p className="hero-content-descrp">
            UzOfin brings intelligent automation, real-time payments, and
            seamless financial operations together so you can scale without
            friction.
          </p>
        </div>
        <div
          className={`hero-action-block ${buttonsAnimation ? "animate" : ""}`}
        >
          <Button
            label="START BUILDING"
            variant="primary"
            size="lg"
            icon={<ArrowRight size={18} />}
          />
          <Button
            label="START BUILDING"
            variant="secondary"
            size="lg"
            icon={<ArrowRight size={18} />}
          />
        </div>
      </div>
    </section>
  );
}
