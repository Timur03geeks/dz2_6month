import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import HomePage from "../pages/HomePage";
import ProductsPage from "../pages/ProductsPage";
import ProductsDetailPage from "../pages/ProductsDetailPage";
import NotFoundPage from "../pages/NotFoundPage";
import CartPage from "../pages/CartPage";

import { getProducts, getProduct } from "../api/productsApi";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "products",
        element: <ProductsPage />,
        loader: getProducts,
      },
      {
        path: "products/:id",
        element: <ProductsDetailPage />,
        loader: ({ params }) => getProduct(params.id),
      },
      {
        path: "cart",
        element: <CartPage />
      },
      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
]);