import React from "react";
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import Filters from "../components/Filters";
import { data } from "../data";
import { Link, useLocation } from "react-router-dom";
import Skeleton from "../components/Skeleton";

export default function CatalogPage({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");
  const location = useLocation();
  const skeletonProducts = [...new Array(8)].map((_, index) => (
    <Skeleton variant="card" key={index} />
  ));

  useEffect(() => {
    getProducts();
  }, []);

  // правильный вариант, при работе сервера раскомментировать
  async function getProducts() {
    try {
      setLoading(true);
      setErrorMessage("");
      const response = await fetch(`https://dummyjson.com/products`);
      if (!response.ok) {
        throw new Error(
          "Произошла ошибка на сервере, попробуйте использовать VPN"
        );
      }
      const data = await response.json();
      setProducts(data.products);
    } catch (error) {
      setErrorMessage(
        "Произошла ошибка на сервере, попробуйте использовать VPN"
      );
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }
  // тестовый вариант, искуственная задержка
  // useEffect(() => {
  //   setLoading(true);
  //   function clearLoading() {
  //     setLoading(false);
  //   }
  //   setTimeout(clearLoading, 5000);
  //   return () => {
  //     clearTimeout(clearLoading);
  //   };
  // }, []);

  const filteredProducts = products.filter((product) => {
    const searchResult = product.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const categoryResult = category === "all" || product.category === category;
    return searchResult && categoryResult;
  });

  const sortedProducts = [...filteredProducts];
  if (sort === "cheap") {
    sortedProducts.sort((a, b) => a.price - b.price);
  }
  if (sort === "expensive") {
    sortedProducts.sort((a, b) => b.price - a.price);
  }

  const allProducts = sortedProducts.map((product) => (
    <ProductCard addToCart={addToCart} key={product.id} product={product} />
  ));

  const renderedProducts = loading ? skeletonProducts : allProducts;

  return (
    <>
      <div className="products__top">
        <h1>Product Catalog</h1>
        <Link
          to={"/cart"}
          state={{ backgroundLocation: location }}
          className="btn btn--primary"
        >
          Open Cart
        </Link>
      </div>
      <Filters
        search={search}
        category={category}
        sort={sort}
        setSearch={setSearch}
        setCategory={setCategory}
        setSort={setSort}
      />

      <div className="products">{renderedProducts}</div>
      {errorMessage ? (
        <h2 className="products__error">{errorMessage}</h2>
      ) : (
        renderedProducts.length === 0 && (
          <h2 className="products__empty">Products not found</h2>
        )
      )}
    </>
  );
}
