"use client"

import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import ScrollTrigger from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export default function Page() {
  const portfolioRef = useRef(null)
  const btnFillRef = useRef(null)

  useLayoutEffect(() => {
    if (!portfolioRef.current) return

    const panels = gsap.utils.toArray(".panel", portfolioRef.current)
    if (panels.length === 0) return

    let ctx = gsap.context(() => {
      const h = window.innerHeight
      const numPanels = panels.length
      const segmentDuration = 1 / numPanels

      gsap.set(panels[0], { opacity: 1, yPercent: 0 })
      gsap.set(panels.slice(1), { opacity: 0, yPercent: 100 })

      panels.forEach((panel, i) => {
        gsap.set(panel, { zIndex: i + 1 })
      })

      const tl = gsap.timeline({ paused: true })

      for (let j = 0; j < numPanels - 1; j++) {
        const start = (j + 1) * segmentDuration
        tl.to(panels[j], { opacity: 0, duration: segmentDuration }, start)
        tl.to(panels[j + 1], { yPercent: 0, opacity: 1, duration: segmentDuration }, start)
      }

      if (btnFillRef.current) {
        const start = (numPanels - 1) * segmentDuration
        tl.to(btnFillRef.current, { width: "100%", duration: segmentDuration }, start)
      }

      ScrollTrigger.create({
        animation: tl,
        trigger: portfolioRef.current,
        pin: true,
        scrub: true,
        start: "top top",
        end: `+=${numPanels * h}px`,
        invalidateOnRefresh: true,
      })

      ScrollTrigger.refresh()
    })

    return () => ctx.revert()
  }, [])

  const projects = [
    {
      title: "E-Commerce Platform",
      desc: "High-performance storefront with animations.",
      img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    },
    {
      title: "Creative Agency",
      desc: "Digital storytelling with motion design.",
      img: "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
    },
    {
      title: "E-Commerce Platform",
      desc: "High-performance storefront with animations.",
      img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    },
    {
      title: "Creative Agency",
      desc: "Digital storytelling with motion design.",
      img: "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
    },
    {
      title: "E-Commerce Platform",
      desc: "High-performance storefront with animations.",
      img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    },
    {
      title: "Creative Agency",
      desc: "Digital storytelling with motion design.",
      img: "https://images.unsplash.com/photo-1492724441997-5dc865305da7",
    },
  ]

  return (
    <>

      <section ref={portfolioRef} className="portfolio">
        <div className="hero">
            <h1>Scroll</h1>
        </div>
        {projects.map((p, i) => (
          <div
            key={i}
            className={`portfolio-item ${i % 2 ? "reverse" : ""} panel`}
          >
            <div className="img">
              <img src={p.img} alt={p.title} loading="eager" />
            </div>
            <div className="text">
              <h2>{p.title}</h2>
              <p>{p.desc}</p>
            </div>
          </div>
        ))}

        <div className="cta-wrapper panel">
          <button
            className="cta-btn"
            onClick={() =>
              document
                .getElementById("contact")
                .scrollIntoView({ behavior: "smooth" })
            }
          >
            <span ref={btnFillRef} className="fill" />
            <span className="label">GET QUOTE</span>
          </button>
          <p className="hint">More projects pending to watch</p>
        </div>
      </section>

      <section id="contact" className="contact">
        <h2>Contact</h2>
        <p>Let’s build something meaningful.</p>
      </section>

      <style jsx>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          background: #0a0a0a;
          color: #fff;
          font-family: Inter, sans-serif;
        }

        .hero {
          height: 100vh;
          display: grid;
          place-items: center;
          font-size: 4rem;
        }

        .portfolio {
          height: 100vh;
          position: relative;
        }

        .panel {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          padding: 10vw 6vw;
          display: flex;
          align-items: center;
        }

        .portfolio-item {
          display: flex;
          align-items: center;
          gap: 6vw;
          width: 100%;
        }

        .portfolio-item.reverse {
          flex-direction: row-reverse;
        }

        .img {
          flex: 1;
        }

        .img img {
          width: 100%;
          height: 60vh;
          object-fit: cover;
          border-radius: 4px;
        }

        .text {
          flex: 1;
        }

        .text h2 {
          font-size: clamp(2.5rem, 5vw, 4rem);
          margin-bottom: 16px;
        }

        .text p {
          opacity: 0.75;
          line-height: 1.6;
          font-size: 1.1rem;
        }

        .cta-wrapper {
          display: grid;
          place-items: center;
          text-align: center;
          gap: 1rem;
        }

        .cta-btn {
          position: relative;
          padding: 18px 52px;
          background: transparent;
          border: 1px solid #fff;
          color: #fff;
          font-size: 14px;
          letter-spacing: 2px;
          overflow: hidden;
          cursor: pointer;
        }

        .cta-btn .fill {
          position: absolute;
          inset: 0;
          width: 0%;
          background: #fff;
          z-index: 0;
          left: 0;
          top: 0;
        }

        .cta-btn .label {
          position: relative;
          z-index: 1;
          transition: color 0.3s ease;
        }

        .cta-btn:hover .label {
          color: #000;
        }

        .hint {
          font-size: 12px;
          opacity: 0.6;
        }

        .contact {
          height: 100vh;
          display: grid;
          place-items: center;
          text-align: center;
          padding: 0 6vw;
        }

        .contact h2 {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .contact p {
          opacity: 0.75;
          font-size: 1.2rem;
        }

        @media (max-width: 768px) {
          .panel {
            padding: 10vw 4vw;
          }

          .portfolio-item,
          .portfolio-item.reverse {
            flex-direction: column;
            text-align: center;
            gap: 2rem;
          }

          .img img {
            height: 40vh;
          }
        }
      `}</style>
    </>
  )
}