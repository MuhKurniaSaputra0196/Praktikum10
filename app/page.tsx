"use client";
import React from "react";
import Image from "next/image";

// Components
import Navbar from "../components/navbar";
import HeroSection from "../components/herosection";
import WorkSection from "../components/worksection";
import ServiceSection from "../components/servicesection";
import Footer from "../components/footer";
import TheSeries from "../components/theSeries";

// Bootstrap
import { Container } from "react-bootstrap";
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

export default function Home() {
  return (
    <div>
      <Navbar />
      <main>

        <HeroSection />

        <Container className="my-5">
          <Row className="my-4">
            <Col md={6} className="align-self-center mb-3">
              <h2>KIMETSU NO YAIBA</h2>
              <p>
                "Kimetsu no Yaiba" secara harfiah berarti "Pedang Penghancur Iblis" atau "Pedang Pembunuh Iblis". Secara lebih terperinci, 鬼 (Ki) berarti iblis, 滅 (Metsu) berarti menghancurkan, の (no) berarti "dari" atau "dari", dan 刃 (Yaiba) berarti pedang. Judul ini sering diterjemahkan secara internasional menjadi "Demon Slayer" (Pembunuh Iblis) agar lebih sederhana dan mudah dipahami.              
              </p>
              <Button 
  variant="info"
  onClick={() => {
    document.getElementById("Faction")?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }}
>
  Learn More
</Button>

            </Col>

            <Col md={6}>
              <Image src="/images/logo.jpeg" alt="About Us" width={500} height={500}/>
            </Col>
          </Row>
        </Container>

        <section id="Faction" className="bg-dark">
          <WorkSection />
        </section>

        <section id="services">
          <ServiceSection />
        </section>

        <section id="The Series">
          <TheSeries />
        </section>

        <Footer />

      </main>
    </div>
  );
}
