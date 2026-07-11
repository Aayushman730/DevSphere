import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

const servicesData = [
  {
    id: 1,
    icon: "fas fa-code",
    title: "Custom Software",
    description:
      "Scalable business software tailored to your workflow.",
  },
  {
    id: 2,
    icon: "fas fa-laptop-code",
    title: "Web Development",
    description:
      "Modern responsive websites built using the latest technologies.",
  },
  {
    id: 3,
    icon: "fas fa-mobile-alt",
    title: "Mobile Apps",
    description:
      "Android and iOS applications with excellent user experience.",
  },
  {
    id: 4,
    icon: "fas fa-cloud",
    title: "Cloud Solutions",
    description:
      "Secure cloud deployment and infrastructure management.",
  },
  {
    id: 5,
    icon: "fas fa-shield-alt",
    title: "Cyber Security",
    description:
      "Protecting your digital assets with enterprise security.",
  },
  {
    id: 6,
    icon: "fas fa-headset",
    title: "24/7 Support",
    description:
      "Dedicated technical support whenever you need it.",
  },
];

export default function AppServices() {
  return (
    <section id="services" className="block services-block">
      <Container fluid>
        <div className="title-holder">
          <h2>Our Services</h2>
          <div className="subtitle">
            Solutions we provide
          </div>
        </div>

        <Row>
          {servicesData.map((service) => (
            <Col lg={4} md={6} key={service.id}>
    <div className="holder">
              <div className="icon">
                <i className={service.icon}></i>
              </div>

              <h3>{service.title}</h3>

              <p>{service.description}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}