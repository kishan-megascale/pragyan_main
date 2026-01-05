"use client";

import { useEffect, useState, useRef } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import gsap from "gsap";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);
  const [bgBlack, setBgBlack] = useState(false);

  const menuItemsRef = useRef([]);
  const menuBgRef = useRef(null);
  const menuIconRef = useRef(null);
  const tl = useRef(null);

  let lastScrollY = 0;

  /* =========================
     HEADER SCROLL BEHAVIOR
  ========================== */
  useEffect(() => {
    const onScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setShowHeader(false);
      } else {
        setShowHeader(true);
      }

      setBgBlack(currentScrollY > 80);
      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* =========================
     GSAP MENU TIMELINE
  ========================== */
  useEffect(() => {
    const ctx = gsap.context(() => {
      tl.current = gsap.timeline({ paused: true });

      tl.current
        .fromTo(
          menuBgRef.current,
          { scale: 0.9, opacity: 0, filter: "blur(20px)" },
          {
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.6,
            ease: "power4.out",
          }
        )
        .fromTo(
          menuItemsRef.current,
          { x: -120, opacity: 0, skewX: -8 },
          {
            x: 0,
            opacity: 1,
            skewX: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.15,
          },
          "-=0.3"
        );
    });

    return () => ctx.revert();
  }, []);

  /* =========================
     OPEN / CLOSE MENU
  ========================== */
  useEffect(() => {
    if (menuOpen) {
      tl.current.play();
    } else {
      tl.current.reverse();
    }

    // 🔥 MENU ICON EFFECT
    if (menuIconRef.current) {
      gsap.fromTo(
        menuIconRef.current,
        { scale: 1, boxShadow: "0 0 0px rgba(248,210,73,0)" },
        {
          scale: 1.25,
          boxShadow: "0 0 25px rgba(248,210,73,0.9)",
          duration: 0.4,
          ease: "power3.out",
          yoyo: true,
          repeat: 1,
        }
      );
    }
  }, [menuOpen]);

  return (
    <>
      {/* ================= HEADER ================= */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 px-8 py-3 flex items-center justify-between text-white transition-all duration-500
        ${showHeader ? "translate-y-0" : "-translate-y-full"}
        ${bgBlack ? "bg-black/80 backdrop-blur" : "bg-transparent"}`}
      >
        <Link href="/" onClick={() => setMenuOpen(false)}>
          <img
            src="/logo/logo_pragyan.webp"
            alt="Pragyan"
            className="h-16 p-1 md:p-0"
          />
        </Link>

        {/* MENU BUTTON */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="relative z-50 flex items-center gap-2 cursor-pointer"
        >
          {menuOpen ? (
            <X size={32} />
          ) : (
            <>
              <span className="font-heading font-medium">Menu</span>

              {/* ICON SQUARE */}
              <span
                ref={menuIconRef}
                className="w-8 h-8 border-2 border-white rounded-md"
              />
            </>
          )}
        </button>
      </nav>

      {/* ================= FULLSCREEN MENU ================= */}
      <div
        ref={menuBgRef}
        className={`fixed inset-0 z-40 md:ps-40 ps-10 bg-black flex items-center justify-start
        ${menuOpen ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        <div className="space-y-10 text-start">
          {[
            { label: "Home", href: "" },
            { label: "Services", href: "services" },
            { label: "Portfolio", href: "portfolio" },
            { label: "About Us", href: "aboutus" },
            { label: "Contact Us", href: "contactus" },
          ].map((item, index) => (
            <Link
              key={item.label}
              href={`/${item.href}`}
              onClick={() => setMenuOpen(false)}
              ref={(el) => (menuItemsRef.current[index] = el)}
              className="group relative block w-fit"
            >
              <span
                className="
                  inline-block
                  text-4xl md:text-5xl lg:text-7xl
                  font-bold text-white
                  transition-all duration-500 ease-out
                  group-hover:translate-x-4
                  group-hover:text-[#f8d249]
                "
              >
                {item.label}
              </span>

              <span
                className="
                  absolute left-0 -bottom-2
                  h-[3px] w-0
                  bg-[#f8d249]
                  transition-all duration-500 ease-out
                  group-hover:w-full
                "
              />
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
