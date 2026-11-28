import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import CatalogPage from "./pages/CatalogPage";
import ProductPage from "./pages/ProductPage";
import NotFoundPage from "./pages/NotFoundPage";
import { useEffect, useState } from "react";
import CartModal from "./components/CartModal";

function App() {
  const [cart, setCart] = useState(getCart());
  const location = useLocation();
  const backgroundLocation = location.state?.backgroundLocation;

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  function getCart() {
    const saveCart = localStorage.getItem("cart");
    if (saveCart) {
      return JSON.parse(saveCart);
    } else {
      return [];
    }
  }

  function clearCart() {
    setCart([])
  }

  function addToCart(product) {
    const findProduct = cart.find((el) => el.id === product.id);
    if (findProduct) {
      setCart((prev) =>
        prev.map((el) =>
          el.id === product.id ? { ...el, count: el.count + 1 } : el
        )
      );
    } else {
      setCart((prev) => [...prev, { ...product, count: 1 }]);
    }
  }
  function minusCartProduct(product) {
    setCart((prev) =>
      prev.map((el) =>
        el.id === product.id ? { ...el, count: el.count - 1 } : el
      )
    );
  }

  function deleteCartProduct(product) {
    if (confirm("You want to delete?")) {
      setCart((prev) => prev.filter((el) => el.id != product.id));
    }
  }

  return (
    <>
      <Routes location={backgroundLocation || location}>
        <Route path="/" element={<CatalogPage addToCart={addToCart} />} />
        <Route
          path="/product/:id"
          element={<ProductPage addToCart={addToCart} />}
        />
        <Route path="*" element={<NotFoundPage />} />
        {/* <Route path="*" element={<Navigate to={"/"}/>}/> */}
      </Routes>
      {backgroundLocation && (
        <Routes>
          <Route
            path="/cart"
            element={
              <CartModal
                addToCart={addToCart}
                minusCartProduct={minusCartProduct}
                deleteCartProduct={deleteCartProduct}
                cart={cart}
                clearCart={clearCart}
              />
            }
          />
        </Routes>
      )}
    </>
  );
}

export default App;
