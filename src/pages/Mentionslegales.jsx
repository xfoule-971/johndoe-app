import {Helmet} from "react-helmet";
import CardScroll from "../components/CardScroll";

const Mentionslegales = () => {
    return (
        <div>
            {/*Utilisation de Helmet pour empecher l'indexation de cette page*/}
            <Helmet>
                <meta name="robots" content="nindex, nofollow" />
            </Helmet>

            <header className="mt-5 pt-5">
                <div className="container text-center mt-4 fw-semibold">
                    <h1 className="fs-1 d-inline-block border-bottom border-primary border-4 pb-2">Mentions légales</h1>
                </div>
            </header>
            
            <section className="container mt-5 mb-5">
                 <CardScroll />
            </section>
        </div>
    )
};
export default Mentionslegales;