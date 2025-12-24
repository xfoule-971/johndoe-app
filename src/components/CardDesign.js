const CardDesign = ({ Icon, title, description }) => {
  return (
    <div className="card card-survol d-flex flex-column h-100 text-center py-4">
      {/* Icône responsive */}
      <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>
        {Icon}
      </div>

      {/* Corps de la carte */}
      <div className="card-body d-flex flex-column">
        <h5 className="card-title fw-bold mb-3">{title}</h5>
        <p className="card-text flex-grow-1">{description}</p>
      </div>
    </div>
  );
};

export default CardDesign;

