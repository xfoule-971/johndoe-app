const CardPortfolio = ({ image, title, description, footerText }) => {
  return (
    <div
      className="card text-center p-0 mx-3 mb-3 col-md-4 card-survol d-flex flex-column"
      style={{ width: '26rem' }} // un peu plus large pour les textes longs
    >
      {image && <img src={image} className="card-img-top" alt={title} />}

      <div className="card-body d-flex flex-column">
        <h5 className="card-title fw-bold">{title}</h5>

        {/* Texte entièrement visible, s'adapte à la carte */}
        <p className="card-text flex-grow-1" style={{ wordWrap: 'break-word' }}>
          {description}
        </p>

        <div className="d-flex justify-content-center mt-3">
          <button className="btn btn-primary hover-shadow-lg px-4">
            Voir le site
          </button>
        </div>
      </div>

      {footerText && <div className="card-footer text-muted">{footerText}</div>}
    </div>
  );
};

export default CardPortfolio;



