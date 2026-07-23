
import { useState, useEffect, useRef } from "react";
import Cards from "../components/Cards";
import useDataContext from "../customHooks/useDataContext";

const Collections = () => {
  const { loading, error, product } = useDataContext();

  // Get products array
  const allProducts = Array.isArray(product)
    ? product
    : product?.products || [];

  // Infinite Scroll
  const [visible, setVisible] = useState(8);
  const loader = useRef(null);

  useEffect(() => {
    setVisible(8);
  }, []);

  useEffect(() => {
    if (visible >= allProducts.length) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible((prev) =>
            Math.min(prev + 8, allProducts.length)
          );
        }
      },
      {
        threshold: 0.5,
      }
    );

    if (loader.current) {
      observer.observe(loader.current);
    }

    return () => observer.disconnect();
  }, [visible, allProducts]);

  if (loading) {
    return (
      <p className="text-center text-2xl mt-10">
        Loading products...
      </p>
    );
  }

  if (error) {
    return (
      <p className="text-center text-2xl mt-10 text-red-600">
        {error}
      </p>
    );
  }

  return (
    <div className="w-full">

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {allProducts.slice(0, visible).map((item) => (
          <Cards
            key={item.id}
            product={item}
          />
        ))}
      </div>

      {visible < allProducts.length && (
        <div
          ref={loader}
          className="flex justify-center items-center py-10 text-lg font-semibold"
        >
          Loading more products...
        </div>
      )}

    </div>
  );
};

export default Collections;