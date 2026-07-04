import { Button } from "antd";
import { useCartStore } from "../store/cartStore";
import { toast } from "react-toastify";

const CartPage = () => {
  const cart = useCartStore((state) => state.cart);
  console.log(cart);
  const removeFromCart = useCartStore(
    (state) => state.removeFromCart
  );

  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">
        Cart
      </h1>
      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        cart.map((item) => (
          <div
            key={item.id}
            className="border p-4 rounded mb-4 flex justify-between items-center"
          >
            <div>
              <h2>{item.title}</h2>
              <p>${item.price}</p>
              <p>Quantity: {item.quantity}</p>
              <p>Total: ${item.price * item.quantity}</p>
            </div>
            <Button
              danger
              onClick={() => {
                removeFromCart(item.id);
                toast.success(`${item.title} removed from cart`);
              }}
            >
              Remove
            </Button>
          </div>
        ))
      )}
    </div>
  );
}

export default CartPage;