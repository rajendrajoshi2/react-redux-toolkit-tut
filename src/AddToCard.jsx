import { Badge } from "react-bootstrap";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const AddToCard = () => {
  const cartSelector = useSelector((state) => state.cart.items);
  //   console.log(cartSelector.length);
  return (
    <Link to="/cart">
      <Badge bg="danger">{cartSelector.length ? cartSelector.length : 0}</Badge>
    </Link>
  );
};

export default AddToCard;
