import { useNavigate } from "react-router-dom";
import Button from "../Button/Button";
function ButtonBack() {
  const navigate = useNavigate();
  return (
    <Button type="back" onClick={() => navigate("/app/cities")}>
      &larr; Back
    </Button>
  );
}

export default ButtonBack;
