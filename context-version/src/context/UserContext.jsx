import { createContext, useReducer } from "react";

export const UserContext = createContext();

const initialState = {
  name: "Subhani",
  isLoggedIn: true
};

function userReducer(state, action) {
  switch (action.type) {
    default:
      return state;
  }
}

export function UserProvider({ children }) {
  const [state, dispatch] = useReducer(
    userReducer,
    initialState
  );

  return (
    <UserContext.Provider
      value={{ state, dispatch }}
    >
      {children}
    </UserContext.Provider>
  );
}