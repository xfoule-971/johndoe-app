import Compte from "../assets/icons/compte.png";
import Geo from "../assets/icons/geo-light.png";
import Book from "../assets/icons/textformat.png";
import Box from "../assets/icons/box-light.png";
import Followers from "../assets/icons/followers.png";
import Following from "../assets/icons/following.png";

const Johnmodal = () => {

  const handleClick = (e) => {
    e.preventDefault();
  };

  return (
    <div
      className="modal fade johnmodal"
      id="exampleModal"
      tabIndex="-1"
      aria-labelledby="exampleModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog modal-lg modal-dialog-centered">
        <div className="modal-content bg-dark border-secondary">

          {/* HEADER */}
          <div className="modal-header border-secondary">
            <h1 className="modal-title fs-5 text-light" id="exampleModalLabel">
              Mon profil GitHub
            </h1>
            <button
              type="button"
              className="btn-close btn-close-white"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
          </div>

          {/* BODY */}
          <div className="modal-body d-flex gap-4">

            {/* AVATAR */}
            <div className="john-avatar">
              <img
                src="https://avatars.githubusercontent.com/u/19842736?v=4"
                alt="avatar"
                className="img-fluid rounded-circle"
              />
            </div>

            {/* INFOS */}
            <div className="john-infos w-100 text-light">

              <div className="john-row">
                <img src={Compte} alt="" />
                <a
                  href="https://github.com/github-john-doe"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  John Doe
                </a>
              </div>

              <hr />

              <div className="john-row">
                <img src={Geo} alt="" />
                <a
                  href="https://maps.app.goo.gl/FLxFkM4aetUdpMDz9"
                  onClick={handleClick}
                >
                </a>
              </div>

              <hr />

              <div className="john-row">
                <img src={Book} alt="" />
                <span>
                  As we all know, John Doe's identity is unknow. I just wanted to
                  contribute without being known.
                </span>
              </div>

              <hr />

              <div className="john-row">
                <img src={Box} alt="" />
                <span>Repositories : 1</span>
              </div>

              <hr />

              <div className="john-row">
                <img src={Followers} alt="" />
                <span>Followers : 19</span>
              </div>

              <hr />

              <div className="john-row">
                <img src={Following} alt="" />
                <span>Following : 0</span>
              </div>

            </div>
          </div>

          {/* FOOTER */}
          <div className="modal-footer border-secondary">
            <button
              type="button"
              className="btn btn-secondary"
              data-bs-dismiss="modal"
            >
              Fermer
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Johnmodal;
