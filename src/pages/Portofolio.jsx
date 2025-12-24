import CardPortfolio from "../components/CardPortofolio";
import Food from "../assets/images/portfolio/fresh-food.jpg";
import Restaurant from "../assets/images/portfolio/restaurant-japonais.jpg";
import Zen from "../assets/images/portfolio/espace-bien-etre.jpg";
import Ref from "../assets/images/portfolio/seo.jpg";
import Codex from "../assets/images/portfolio/coder.jpg";
import Screen from "../assets/images/portfolio/screens.jpg";

const Portfolio = () => {
  const portfolio = [
    {
      image: Food,
      title: "Fresh Food",
      description: "Site de vente de produits frais en ligne",
      footerText: "Site réalisé avec PHP et MySQL"
    },
    {
        image: Restaurant,
        title: "Restaurant Akira",
        description: "Site de vente de produits frais en ligne",
        footerText: "Site réalisé avec WordPress"
    },
    {
        image: Zen,
        title: "Espace bien-être",
        description: "Site de vente de produits frais en ligne",
        footerText: "Site réalisé avec LARAVEL"
    },
    {
        image: Ref,
        title: "SEO",
        description: "Amélioration du référencement d'un site e-commerce",
        footerText: "utlisation des outils SEO"
    },
    {
        image: Codex,
        title: "Création d'une API",
        description: "Création d'une API RESTFULL publique",
        footerText: "PHP - SYMFONY"
    },
    {
        image: Screen,
        title: "Maquette d'un site web",
        description: "Création du prototype d'un site",
        footerText: "Réalisé avec FIGMA"
    }
  ];

  return (
    <div>
      <header>
        <div className="banner"></div>
        <div className="container text-center mt-4 fw-semibold">
          <h1 className="fs-1">Portfolio</h1>
          <p className="d-inline-block border-bottom border-primary border-4 pb-2">
            Voici quelques-unes de mes réalisations
          </p>
        </div>
      </header>

      <section className="container mt-4 mb-4">
        <div className="row g-4 d-flex flex-wrap justify-content-center align-items-stretch">
          {portfolio.map((item, idx) => (
            <div key={idx} className="col-12 col-md-4 d-flex">
              <CardPortfolio
                image={item.image}
                title={item.title}
                description={item.description}
                footerText={item.footerText}
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
