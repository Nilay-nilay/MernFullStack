// import { useState, useEffect, createContext, useMemo } from "react";
// import {fetchApiData} from "../../utils/Api"
// import { useState, useContext, useMemo, useEffect, useRef } from "react";
// const DataContext = createContext();

// export const DataProvider = ({children}) => {

//     const [product, setProduct] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);

//     useEffect(() => {
//         const loadData = async () => {
//             try {
//                 setLoading(true);
//                 const data = await fetchApiData();
//                 setProduct(data)
//             } catch (error) {
//                 setError(error.message)
//             } finally {
//                 setLoading(false)
//             }
//         }
//         loadData();
//     }, [])

//     const values = useMemo(()=> ({
//       product, loading, error
//     }),[product, loading, error]);

//     return (
//         <DataContext.Provider value={values}>
//             {children}
//         </DataContext.Provider>
//     )
// }

// export default DataContext;

// import { createContext, useState, useEffect, useMemo } from "react";
// import { fetchApiData } from "../../utils/Api";

// const DataContext = createContext();

// export const DataProvider = ({ children }) => {
//   const [product, setProduct] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const loadData = async () => {
//       try {
//         setLoading(true);
//         const data = await fetchApiData();
//         setProduct(data);
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadData();
//   }, []);

//   const values = useMemo(
//     () => ({
//       product,
//       loading,
//       error,
//     }),
//     [product, loading, error]
//   );

//   return (
//     <DataContext.Provider value={values}>
//       {children}
//     </DataContext.Provider>
//   );
// };

// export default DataContext;

import { createContext, useState, useEffect, useMemo } from "react";
import { fetchApiData } from "../../utils/Api";

const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Cart State
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem("cart")) || [];
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const data = await fetchApiData();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Save Cart in LocalStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Add To Cart
  const addToCart = (item) => {
    const exist = cart.find((product) => product.id === item.id);

    if (exist) {
      setCart(
        cart.map((product) =>
          product.id === item.id
            ? { ...product, quantity: product.quantity + 1 }
            : product
        )
      );
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  // Remove
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // Increase Quantity
  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease Quantity
  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Total Items
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Total Price
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const values = useMemo(
    () => ({
      product,
      loading,
      error,

      cart,
      addToCart,
      removeFromCart,
      increaseQty,
      decreaseQty,
      cartCount,
      cartTotal,
    }),
    [
      product,
      loading,
      error,
      cart,
      cartCount,
      cartTotal,
    ]
  );

  return (
    <DataContext.Provider value={values}>
      {children}
    </DataContext.Provider>
  );
};

export default DataContext;