"use client";
import Image from "next/image";
import { useRef } from "react";

export default function TheSeries() {

  const posters = [
    {
      year: "2019",
      title: "",
      img: "/images/2019.jpeg",
    },
    {
      year: "2020",
      title: "",
      img: "/images/2020.jpeg",
    },
    {
      year: "2021",
      title: "",
      img: "/images/2021.jpeg",
    },
    {
      year: "2021",
      title: "",
      img: "/images/2021_.jpeg",
    },
    {
      year: "2023",
      title: "",
      img: "/images/2023.png",
    },
    {
      year: "2023",
      title: "",
      img: "/images/2023_.jpeg",
    },
    {
      year: "2024",
      title: "",
      img: "/images/2024.jpeg",
    },
    {
      year: "2024",
      title: "",
      img: "/images/2024_.png",
    },
    {
      year: "2025",
      title: "",
      img: "/images/infinty castle.jpeg",
    }



  ];

  const carouselRef = useRef<HTMLDivElement | null>(null);

  const scrollLeft = () => {
    carouselRef.current?.scrollBy({ left: -350, behavior: "smooth" });
  };

  const scrollRight = () => {
    carouselRef.current?.scrollBy({ left: 350, behavior: "smooth" });
  };

  return (
    <div className="series-wrapper">

      <div className="series-header">
        <h1>THE SERIES</h1>
        <div className="series-ink"></div>
      </div>

      <div className="series-carousel" ref={carouselRef}>
        {posters.map((p, i) => (
          <div key={i} className="series-card">

            <p className="series-year">{p.year}</p>

            <p className="series-subtitle">{p.title}</p>

            <Image 
              src={p.img}
              width={300}
              height={450}
              alt={p.title}
              className="series-poster"
            />
          </div>
        ))}
      </div>

      <button className="series-arrow left" onClick={scrollLeft}>❮</button>
      <button className="series-arrow right" onClick={scrollRight}>❯</button>

    </div>
  );
}
