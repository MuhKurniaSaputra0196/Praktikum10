'use client';

import React, { useState } from 'react';
import Image from 'next/image';

import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

export default function NavbarGlobal() {
  const [query, setQuery] = useState("");

const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();

    if (!query.trim()) return;

    const text = query.toLowerCase();

    const elements = document.body.querySelectorAll<HTMLElement>("*");

    let foundElement: HTMLElement | null = null;

    elements.forEach((el) => {
        if (!foundElement && el.innerText && el.innerText.toLowerCase().includes(text)) {
            foundElement = el;
        }
    });
    if (foundElement) {
        (foundElement as HTMLElement).scrollIntoView({
            behavior: "smooth",
            block: "center",
        });
    } else {
        alert("Pencarian tidak ditemukan!");
    }
};

  return (
    <Navbar expand="lg" className="navbar-custom">
      <Container fluid>
        <Navbar.Brand href="#hero">
          <Image
            src="/images/judul.jpeg"
            alt="My Website Logo"
            width={40}
            height={40}
          />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav className="me-auto my-2 my-lg-0" navbarScroll>
            <Nav.Link href="#services">Main Character</Nav.Link>
            <Nav.Link href="#Faction">Faction</Nav.Link>
            <Nav.Link href="#The Series">The Series</Nav.Link>
          </Nav>

          <Form className="d-flex" onSubmit={handleSearch}>
            <Form.Control
              type="search"
              placeholder="Search"
              className="me-2"
              aria-label="Search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <Button variant="outline-success" type="submit">
              Search
            </Button>
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
