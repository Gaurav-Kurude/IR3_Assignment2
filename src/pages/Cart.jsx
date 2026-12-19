import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Cart() {
  const cart = [
    { id: 1, name: "Product 1", price: 99.99, quantity: 2 },
    { id: 2, name: "Product 2", price: 129.99, quantity: 1 },
    { id: 3, name: "Product 3", price: 79.99, quantity: 3 },
  ];
  const product1 = cart.find((item) => item.id === 1);
  const total = product1.price * product1.quantity;

  const totalPrice = cart.reduce(
    (acc, curr) => acc + curr.price * curr.quantity,
    0
  );

  const cartItems = cart.map((cart) => (
    <div key={cart.id} className="mb-3 border-bottom">
      <div className="d-flex justify-content-between align-items-center">
        <h5>{cart.name}</h5>
        <strong>Total: ${(cart.price * cart.quantity).toFixed(2)}</strong>
      </div>
      <p>Price: ${cart.price}</p>
      <p>Quantity: {cart.quantity}</p>
    </div>
  ));
  return (
    <>
      <Header />
      <main className="container py-4">
        <h1 className="display-3">Shopping Cart</h1>

        <div className="card">
          <div className="card-body">
            {/* ITEMS */}
            {cartItems}
          </div>
        </div>
        <h3>Total Price: ${totalPrice}</h3>
      </main>
      <Footer />
    </>
  );
}
