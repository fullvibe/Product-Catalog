import React from "react";
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <>
      <div className="not-found">
        <p className="not-found__code">404</p>
        <h1 className="not-found__title">Page Not Found</h1>
        <p className="not-found__text">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <Link to={"/"} className="not-found__link">
          Go Home
        </Link>
      </div>
    </>
  );
}
