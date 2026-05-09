import { createContext, useReducer } from "react";

export const AppContext = createContext();

const initialState = {
  cart: {
    items: [],
    isOpen: true
  },

  user: {
    name: "Subhani",
    isLoggedIn: true
  },

  ui: {
    theme: "light",
    notification: null
  }
};

function appReducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART":
      return {
        ...state,
        cart: {
          ...state.cart,
          items: [...state.cart.items, action.payload]
        }
      };

    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: {
          ...state.cart,
          items: state.cart.items.filter(
            (item, index) => index !== action.payload
          )
        }
      };

    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}