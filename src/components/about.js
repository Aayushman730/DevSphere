import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Image from "react-bootstrap/Image";
import img1 from "../assests/images/img1.jpg";

export default function AppAbout() {
  return (
    <section id="about" className="block about-block">
      <Container fluid>

        <div className="title-holder">
          <h2>About DevSphere</h2>
          <div className="subtitle">
            Building digital products that inspire growth
          </div>
        </div>

        <Row className="align-items-center">

          <Col lg={6}>
            <Image src={img1} fluid rounded className="about-image"/>
          </Col>

          <Col lg={6}>

            <h3>
              We Create Modern Software Solutions For Growing Businesses
            </h3>

            <p>
              DevSphere is a software development company focused on
              delivering high-quality websites, business applications,
              and scalable digital solutions that help companies grow.
            </p>

            <p>
              Our team combines clean design, modern technologies,
              and user-focused development to build products that are
              fast, secure, and easy to use.
            </p>

            <div className="about-stats">

              <div className="stat-card">
                <h2>50+</h2>
                <span>Projects Delivered</span>
              </div>

              <div className="stat-card">
                <h2>25+</h2>
                <span>Happy Clients</span>
              </div>

              <div className="stat-card">
                <h2>5+</h2>
                <span>Years Experience</span>
              </div>

            </div>

          </Col>

        </Row>

      </Container>
    </section>
  );
}