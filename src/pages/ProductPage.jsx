import React, { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { data } from "../data";
import Carousel from "../components/Carousel";
import Skeleton from "../components/Skeleton";

export default function ProductPage({ addToCart }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  useEffect(() => {
    getProduct();
  }, [id]);

  // правильный вариант, при работе сервера раскомментировать
  async function getProduct() {
    try {
      setLoading(true);
      setErrorMessage("");
      const response = await fetch(`https://dummyjson.com/products/${id}`);
      if (!response.ok) {
        throw new Error(
          "Произошла ошибка на сервере, попробуйте использовать VPN"
        );
      }
      const data = await response.json();
      setProduct(data);
      // setProduct(data.products.find((el) => el.id == id));
    } catch (error) {
      setErrorMessage(
        "Произошла ошибка на сервере, попробуйте использовать VPN"
      );
      setProduct(null);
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

  const skeletonReviews = [...new Array(3)].map((_, index) => (
    <Skeleton variant="rect" height="100px" radius="12px" key={index} />
  ));
  const reviews = product?.reviews.map((review, index) => (
    <div key={index} className="review">
      <div className="review__head">
        <h2 className="review__name">{review.reviewerName}</h2>
        <p className="review__rating">Rating: {review.rating}</p>
      </div>
      <p className="review__comment">{review.comment}</p>
    </div>
  ));

  const renderReviews = loading ? skeletonReviews : reviews;

  return (
    <>
      <div className="products__top">
        {loading ? (
          <Skeleton variant="text" width="230px" />
        ) : (
          <h1>{product?.title}</h1>
        )}
        <Link
          to={"/cart"}
          state={{ backgroundLocation: location }}
          className="btn btn--primary"
        >
          Open Cart
        </Link>
      </div>

      {errorMessage ? (
        <h2 className="products__error">{errorMessage}</h2>
      ) : (
        <div className="product-page">
          <div className="product-page__gallery">
            {loading ? (
              <Skeleton variant="rect" height="380px" radius="12px" />
            ) : (
              <Carousel images={product?.images} />
            )}
          </div>
          <div className="product-page__info">
            {loading ? (
              <Skeleton variant="text" lines={3} />
            ) : (
              <p className="product-page__desc">{product?.description}</p>
            )}
            <div className="product-page__meta">
              {loading ? (
                <>
                  <Skeleton variant="text" width="100px" />
                  <Skeleton variant="text" width="100px" />
                </>
              ) : (
                <>
                  <p className="product-page__price">$ {product?.price}</p>
                  <p className="product-page__rating">
                    Rating: {product?.rating}
                  </p>
                </>
              )}
            </div>
            <div className="reviews">
              <h2 className="reviews__title">Reviews</h2>
              {renderReviews}
            </div>
            <div className="product-page__actions">
              <button
                className="product-page__add"
                onClick={() => addToCart(product)}
              >
                Add To Cart
              </button>
              <Link to={"/"} className="product-page__back">
                Back To Catalog
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
