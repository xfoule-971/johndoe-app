import CardDesign from "../components/CardDesign";
import Burste from "../assets/icons/burste.png";
import Code from "../assets/icons/code.png";
import Lupe from "../assets/icons/lupe.png";

const Services = () => {
  const services = [
    {
      Icon: <img src={Burste} alt="UX Design" className="img-fluid" />,
      title: "L'UX Design",
      description:
        "L'UX design consiste à concevoir des produits (sites web, apps, logiciels...) en plaçant l'utilisateur au centre des préoccupations pour une expérience fluide et agréable."
    },
    {
      Icon: <img src={Code} alt="Développement Web" className="img-fluid" />,
      title: "Développement web",
      description:
        "Le développement de sites web consiste à créer des sites internet en utilisant HTML, CSS, Javascript, PHP et frameworks comme Bootstrap, React, Angular."
    },
    {
      Icon: <img src={Lupe} alt="Référencement" className="img-fluid" />,
      title: "Référencement",
      description:
        "Le SEO (référencement naturel) optimise un site web pour apparaître dans les résultats de moteurs de recherche et attirer un maximum de visiteurs qualifiés."
    }
  ];

  return (
    <div>
      <header>
        <div className="banner"></div>
        <div className="container text-center mt-4 fw-semibold">
            <h1 className="fs-1">Mon offre de services</h1>
            <p className="d-inline-block border-bottom border-primary border-4 pb-2">
                Voici les prestations sur lesquelles je peux intervenir
            </p>
        </div>
      </header>

      <section className="container mt-3 mb-5">
        <div className="row g-4 d-flex flex-wrap justify-content-center align-items-stretch">
          {services.map((service, idx) => (
            <div key={idx} className="col-12 col-md-4 d-flex">
              <CardDesign
                Icon={service.Icon}
                title={service.title}
                description={service.description}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Services;
