import CardForm from "../components/CardForm";
import CardCoord from "../components/CardCoord";

const Contact = () => {
    return (
        <div>
            <header className="mt-5 pt-5">
                <div className="container text-center mt-4 fw-semibold">
                    <h1 className="fs-1">Contact</h1>
                    <p className="d-inline-block border-bottom border-primary border-4 pb-2">
                        Pour me contacter en vue d'un entretien ou d'une future collaboration, 
                        merci de remplir le formule de contact.
                    </p>
                </div>
            </header>

            <section className="container mt-5 mb-5 shadow-lg p-3">
                <div className="row">
                    <CardForm />
                    <CardCoord />
                </div>
            </section>
        </div>
    )
};
export default Contact;