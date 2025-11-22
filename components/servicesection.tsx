"use client";
import { Container, Row, Col, Image } from 'react-bootstrap';

function ServiceSection() {
    return (
      <div className="service-section-bg">
        <Container className='my-5'>
            <Row>
                <Col md={4} className="mb-3 text-center mb-3 py=3">
                    <h3>KAMADO TANJIROU</h3>
                    <Image src="images/Tanjiro.jpeg" alt="Service 1" fluid ></Image>
                </Col>
                <Col md={4} className="mb-3 text-center mb-3 py=3">
                    <h3>ZENITSU AGATSUMA</h3>
                    <Image src="images/Zenitsuu.jpeg" alt="Service 2" fluid ></Image>
                </Col>
                    <Col md={4} className="mb-3 text-center mb-3 py=3">
                    <h3>INOSUKE HASHIBIRA</h3>
                    <Image src="images/Inosuke.jpeg" alt="Service 3" fluid ></Image>
                </Col>
            </Row>
        </Container>
     </div>
    )
}

export default ServiceSection;