
import { createContext, useContext, useState } from "react";

const ShopContext = createContext();

export const ShopProvider = ({ children }) => {

  // Cart State
  const [cartItems, setCartItems] = useState([]);

  // Wishlist State
  const [wishlistItems, setWishlistItems] = useState([]);

  // Add To Cart
  const addToCart = (product) => {
    setCartItems((prevCart) => {
      const existingProduct = prevCart.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // Remove From Cart
  const removeFromCart = (id) => {
    setCartItems((prevCart) =>
      prevCart.filter((item) => item.id !== id)
    );
  };

  // Increase Quantity
  const increaseQuantity = (id) => {
    setCartItems((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease Quantity
  const decreaseQuantity = (id) => {
    setCartItems((prevCart) =>
      prevCart.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  // Cart Total
  const cartTotal = cartItems.reduce(
    (total, item) => total + Number(item.price) * item.quantity,
    0
  );

  // Cart Item Count
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Add To Wishlist
  const addToWishlist = (product) => {
    setWishlistItems((prevWishlist) => {
      const alreadyExists = prevWishlist.some(
        (item) => item.id === product.id
      );

      if (alreadyExists) {
        return prevWishlist;
      }

      return [...prevWishlist, product];
    });
  };

  // Remove From Wishlist
  const removeFromWishlist = (id) => {
    setWishlistItems((prevWishlist) =>
      prevWishlist.filter((item) => item.id !== id)
    );
  };

  // Toggle Wishlist
  const toggleWishlist = (product) => {
    const exists = wishlistItems.some(
      (item) => item.id === product.id
    );

    if (exists) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  // Check Wishlist
  const isInWishlist = (id) => {
    return wishlistItems.some((item) => item.id === id);
  };

  return (
    <ShopContext.Provider
      value={{
        cartItems,
        wishlistItems,
        cartTotal,
        cartCount,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        isInWishlist,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

// Custom Hook
export const useShop = () => {
  const context = useContext(ShopContext);

  if (!context) {
    throw new Error("useShop must be used inside ShopProvider");
  }

  return context;
};
