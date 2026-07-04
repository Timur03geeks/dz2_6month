import { Button, Card, Flex } from "antd";
import { Link } from "react-router-dom";
import { useCartStore } from "../store/cartStore";
import { toast } from "react-toastify";

const ProductCard = ({ product }) => {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <div className="border rounded-lg shadow hover:shadow-lg transition p-4">
      <Card className="h-full">
        <Flex vertical gap={12}>
          <img
            src={product.images[0]}
            alt={product.title}
            className="w-full h-60 object-cover rounded"
          />

          <h2 className="text-xl font-semibold">
            {product.title}
          </h2>

          <p className="text-blue-600 font-bold">
            ${product.price}
          </p>

          <Link to={`/products/${product.id}`}>
            <Button type="primary" block >
              More info
            </Button>
          </Link>

          <Button
            type="primary"
            onClick={() => {
              addToCart(product);
              toast.success(`${product.title} added to cart`);
            }}
          >
            Add to cart
          </Button>
          
        </Flex>
      </Card>
    </div>
  );
}

export default ProductCard;
