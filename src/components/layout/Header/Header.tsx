import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Button from "../../shared/Button/Button";
import logoLarge from "../../../assets/UzoFinLogo.svg";

import "./header.scss";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isPinned, setIsPinned] = useState(true);
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const heroAction = document.querySelector(".powering-tools") as HTMLElement;

    if (!heroAction || !headerRef.current) return;

    const handleScroll = () => {
      const heroTop = heroAction.getBoundingClientRect().top;
      const headerHeight = headerRef.current!.offsetHeight;

      // Stop sticky when hero-action-block hits top
      setIsPinned(heroTop > headerHeight);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // run once on mount

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      ref={headerRef}
      className={`appHeader ${isPinned ? "sticky" : "released"}`}
    >
      <div className="container">
        {/* Logo */}
        <a href="/" className="logo">
          <img src={logoLarge} alt="UzoFin" />
        </a>

        {/* Desktop Navigation */}
        <nav className="nav desktop">
          <div className="nav-item">
            <a className="active">AI Banking</a>
          </div>

          <div className="nav-item dropdown">
            <span>Payments</span>
            <ChevronDown size={18} />
          </div>

          <div className="nav-item dropdown">
            <span>Payouts</span>
            <ChevronDown size={18} />
          </div>

          <div className="nav-item">
            <a>Support</a>
          </div>
        </nav>

        {/* Desktop CTA */}
        <div className="cta desktop">
          <Button
            label="START BUILDING"
            variant="primary"
            size="lg"
            icon={<ArrowRight size={18} />}
          />
        </div>

        {/* Hamburger */}
        <button
          className="hamburger"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <nav>
          <a onClick={() => setMenuOpen(false)}>AI Banking</a>
          <a onClick={() => setMenuOpen(false)}>Payments</a>
          <a onClick={() => setMenuOpen(false)}>Payouts</a>
          <a onClick={() => setMenuOpen(false)}>Support</a>

          <Button
            label="START BUILDING"
            variant="primary"
            size="lg"
            icon={<ArrowRight size={18} />}
          />
        </nav>
      </div>
    </header>
  );
}
