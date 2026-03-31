import { createContext, useContext, useReducer } from "react";

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD_ITEM": {
      const exists = state.find(
        (i) => i.id === action.payload.id && i.talle === action.payload.talle
      );
      if (exists) {
        return state.map((i) =>
          i.id === action.payload.id && i.talle === action.payload.talle
            ? { ...i, cantidad: i.cantidad + 1 }
            : i
        );
      }
      return [...state, { ...action.payload, cantidad: 1 }];
    }
    case "REMOVE_ITEM":
      return state.filter(
        (i) => !(i.id === action.payload.id && i.talle === action.payload.talle)
      );
    case "UPDATE_QTY":
      return state.map((i) =>
        i.id === action.payload.id && i.talle === action.payload.talle
          ? { ...i, cantidad: action.payload.cantidad }
          : i
      );
    case "CLEAR_CART":
      return [];
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, []);

  const addItem = (product, talle) =>
    dispatch({ type: "ADD_ITEM", payload: { ...product, talle } });

  const removeItem = (id, talle) =>
    dispatch({ type: "REMOVE_ITEM", payload: { id, talle } });

  const updateQty = (id, talle, cantidad) =>
    dispatch({ type: "UPDATE_QTY", payload: { id, talle, cantidad } });

  const clearCart = () => dispatch({ type: "CLEAR_CART" });

  const total = cart.reduce((acc, i) => acc + i.precio * i.cantidad, 0);
  const totalItems = cart.reduce((acc, i) => acc + i.cantidad, 0);

  return (
    <CartContext.Provider
      value={{ cart, addItem, removeItem, updateQty, clearCart, total, totalItems }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);