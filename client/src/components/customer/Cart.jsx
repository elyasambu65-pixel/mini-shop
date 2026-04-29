import { useSelector, useDispatch } from 'react-redux';

export default function Cart() {
  const dispatch = useDispatch();

  const { items, isLoading, error } = useSelector((state) => state.cart);

  const totalCost = items.reduce(
    (total, item) => total + item.quantity * item.price,
    0
  );

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="container-fluid bg-white p-5">
      <h2 className="text-center mb-4">Cart Items</h2>

      {items.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        items.map((item, idx) => (
          <div key={item.id || idx}>
            <span>
              {item.name} - {item.quantity} x {item.price} ={" "}
              {item.quantity * item.price}
            </span>

            <button
              className="btn btn-primary m-2"
              onClick={() => {
                // TODO: dispatch increase quantity action
              }}
            >
              +
            </button>

            <button
              className="btn btn-primary m-2"
              onClick={() => {
                // TODO: dispatch decrease quantity / remove action
              }}
            >
              -
            </button>
          </div>
        ))
      )}

      <p className="mt-4">Total cost: {totalCost}</p>
    </div>
  );
}