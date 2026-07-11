import Carousel from "react-bootstrap/Carousel";

var heroData = [
  {
    id: 1,
    image: require("../assests/images/img-hero1.jpg"),
    title: "Transforming Ideas Into Powerful Digital Solutions",
    description:
      "Empowering businesses with innovative software, responsive web applications, and scalable digital solutions built for the future.",
    link: "#services",
  },
];

export default function AppHero() {
  return (
    <section id="home" className="hero-block">
      <Carousel
        data-bs-theme="dark"
        controls={false}
        indicators={false}
        interval={5000}
        >
        {heroData.map((hero) => {
          return (
            <Carousel.Item key={hero.id}>
              <img
                className="d-block w-100"
                src={hero.image}
                alt={"slide " + hero.id}
              />
              <Carousel.Caption>
                <h5>{hero.title}</h5>
                <p>{hero.description}</p>
                <div className="hero-buttons">
                <a className="btn btn-primary me-3" href="#services">
                  Explore Services
                </a>

                <a className="btn btn-outline-light" href="#contact">
                  Contact Us
                </a>
                </div>
              </Carousel.Caption>
            </Carousel.Item>
          );
        })}
      </Carousel>
    </section>
  );
}
