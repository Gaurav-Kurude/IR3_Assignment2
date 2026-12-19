// import "./styles.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { Link } from "react-router-dom";

export default function App() {
  return (
    <>
      <Header />
      <div className="App container py-4">
        <h1 className="display-2 mb-4 text-start">Featured Restaurant</h1>
        <div className="row">
          {/* कार्ड 1 */}
          <div className="col-md-4 mb-4">
            <div className="card h-100">
              <img
                src="https://placehold.co/400x300"
                className="card-img-top"
                alt="Product 1"
              />
              <div className="card-body text-start">
                <h5 className="card-title">Product 1</h5>
                <p className="card-text">
                  Some quick example text to build on the card title and make up
                  the bulk of the card’s content.
                </p>
                <Link to="/products/1" className="btn btn-primary">
                  View Product
                </Link>
              </div>
            </div>
          </div>

          {/* कार्ड 2 */}
          <div className="col-md-4 mb-4">
            <div className="card h-100">
              <img
                src="https://placehold.co/400x300"
                className="card-img-top"
                alt="Product 2"
              />
              <div className="card-body text-start">
                <h5 className="card-title">Product 2</h5>
                <p className="card-text">
                  Some quick example text to build on the card title and make up
                  the bulk of the card’s content.
                </p>
                <Link to="/products/2" className="btn btn-primary">
                  View Product
                </Link>
              </div>
            </div>
          </div>

          {/* कार्ड 3 */}
          <div className="col-md-4 mb-4">
            <div className="card h-100">
              <img
                src="https://placehold.co/400x300"
                className="card-img-top"
                alt="Product 3"
              />
              <div className="card-body text-start">
                <h5 className="card-title">Product 3</h5>
                <p className="card-text">
                  Some quick example text to build on the card title and make up
                  the bulk of the card’s content.
                </p>
                <Link to="/products/3" className="btn btn-primary">
                  View Product
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
