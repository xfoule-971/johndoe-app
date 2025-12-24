const CardForm = () => {
  return (
    <div className="col-md-6 mb-4">
      <h2 className="border-bottom border-primary border-4 fw-bold mb-4 p-2">
        Formulaire de contact
      </h2>

      <form name="contact" method="post">
        <div className="mb-3">
          <input
            type="text"
            name="username"
            id="username"
            placeholder="Votre nom"
            required
            className="form-control p-2 rounded-1"
          />
        </div>

        <div className="mb-3">
          <input
            type="email"
            name="email"
            id="email"
            placeholder="Votre adresse email"
            required
            className="form-control p-2 rounded-1"
          />
        </div>

        <div className="mb-3">
          <input
            type="tel"
            name="phone"
            id="phone"
            placeholder="Votre numéro de téléphone"
            required
            className="form-control p-2 rounded-1"
          />
        </div>

        <div className="mb-3">
          <input
            type="text"
            name="subject"
            id="subject"
            placeholder="Sujet"
            required
            className="form-control p-2 rounded-1"
          />
        </div>

        <div className="mb-3">
          <textarea
            name="message"
            id="message"
            rows="8"
            placeholder="Votre message"
            required
            className="form-control p-2 rounded-1"
          ></textarea>
        </div>

        <div className="text-center">
          <input
            type="submit"
            value="Envoyer"
            className="btn btn-primary px-5"
          />
        </div>
      </form>
    </div>
  );
};

export default CardForm;
