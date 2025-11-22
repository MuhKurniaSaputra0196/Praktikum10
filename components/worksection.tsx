'use client'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Container, Row, Col } from 'react-bootstrap';

function WorkSection() {

    const [show1, setShow1] = useState(false);
    const [show2, setShow2] = useState(false);
    const [show3, setShow3] = useState(false);

    return (
        <div className="work-section-bg">
            <Container>
                <Row className='mb-3'>
                    <Col md={12} className="text-center">
                        <h2>Penjelasan peran tokoh dari setiap karakter</h2>
                        <p>Berikut penjelasan tentang peran dari setiap karakter di Kimetsu No Yaiba (Demon Slayer)</p>
                    </Col>
                </Row>

                <Row>

                    <Col md={4} className="mb-3">
                        <Card>
                            <Card.Img variant="top" src="/images/Kamaboko.jpeg" />
                            <Card.Body>
                                <Card.Title>Kamaboko Squad</Card.Title>

                                {show1 && (
                                    <Card.Text>
                                        "Kamaboko Squad" adalah julukan informal yang sering diberikan oleh penggemar untuk merujuk pada Trio Protagonis di awal cerita, yaitu Tanjiro, Zenitsu, dan Inosuke. Mereka adalah inti dari perlawanan terhadap para Iblis. Peran terhadap Film/Seri: Mereka adalah kekuatan pendorong cerita. Perjalanan mereka dari pembasmi iblis tingkat rendah menjadi petarung kunci menunjukkan pertumbuhan, persahabatan, dan harapan dalam melawan kegelapan. 
                                    </Card.Text>
                                )}

                                <Button variant="primary" onClick={() => setShow1(!show1)}>
                                    {show1 ? "Read Less" : "Read More"}
                                </Button>
                            </Card.Body>
                        </Card>
                    </Col>

                    <Col md={4} className="mb-3">
                        <Card>
                            <Card.Img variant="top" src="/images/Muzan.jpeg" />
                            <Card.Body>
                                <Card.Title>Demon (Upper Moon)</Card.Title>

                                {show2 && (
                                    <Card.Text>
                                        Para Iblis adalah antagonis utama. Mereka adalah manusia yang diubah melalui darah Raja Iblis, Kibutsuji Muzan. Mereka memaksa Hashira dan Kamaboko Squad untuk terus berkembang. Upper Moon adalah 12 iblis terkuat ciptaan Muzan, dan biasanya membutuhkan minimal dua Hashira untuk mengalahkannya.
                                    </Card.Text>
                                )}

                                <Button variant="primary" onClick={() => setShow2(!show2)}>
                                    {show2 ? "Read Less" : "Read More"}
                                </Button>
                            </Card.Body>
                        </Card>
                    </Col>

                    <Col md={4} className="mb-3">
                        <Card>
                            <Card.Img variant="top" src="/images/Hashira.jpeg" />
                            <Card.Body>
                                <Card.Title>Hashira</Card.Title>

                                {show3 && (
                                    <Card.Text>
                                        Hashira adalah pendekar pedang elit dalam Demon Slayer Corps. Mereka melatih Kamaboko Squad dan menjadi garis pertahanan paling kuat umat manusia melawan Upper Moon. Para Hashira adalah pilar kekuatan, pengorbanan, dan dedikasi ekstrem dalam cerita Demon Slayer.
                                    </Card.Text>
                                )}

                                <Button variant="primary" onClick={() => setShow3(!show3)}>
                                    {show3 ? "Read Less" : "Read More"}
                                </Button>
                            </Card.Body>
                        </Card>
                    </Col>

                </Row>
            </Container>
        </div>
    )
}

export default WorkSection;
