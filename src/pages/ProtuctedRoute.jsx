import { useEffect } from "react";
import { useAuthContext } from "../Contexts/FakeAuthContext";
import { useNavigate } from "react-router-dom";

function ProtuctedRoute({ children }) {
  const { isAuth } = useAuthContext();
  const navigate = useNavigate();

  useEffect(
    function () {
      if (!isAuth) navigate("/");
    },
    [isAuth, navigate]
  );

  return isAuth ? children : null;
}

export default ProtuctedRoute;
