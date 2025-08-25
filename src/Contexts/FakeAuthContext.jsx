import { createContext, useContext, useReducer } from "react";

const initailState = {
  user: null,
  isAuth: false,
};

const FAKE_USER = {
  name: "Jack",
  email: "jack@example.com",
  password: "qwerty",
  avatar: "https://i.pravatar.cc/100?u=zz",
};

function reducer(state, action) {
  const { type, payload } = action;
  switch (type) {
    case "login":
      return { ...state, user: payload, isAuth: true };
    case "logout":
      return { ...state, user: null, isAuth: false };
    default:
      throw new Error("unknown action");
  }
}

const AuthContext = createContext();

function AuthProividerContext({ children }) {
  const [{ user, isAuth }, dispatch] = useReducer(reducer, initailState);

  function login(email, password) {
    if (email === FAKE_USER.email && password === FAKE_USER.password)
      dispatch({ type: "login", payload: FAKE_USER });
  }
  function logout() {
    dispatch({ type: "logout" });
  }

  return (
    <AuthContext.Provider value={{ user, isAuth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

function useAuthContext() {
  const authContext = useContext(AuthContext);
  return authContext;
}

export { AuthProividerContext, useAuthContext };
