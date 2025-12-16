import { Card, Button, Container, Badge, Form } from "react-bootstrap";
import { clearAllItems, removeItem } from "./redux/slice";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Cart() {
  const dispatch = useDispatch();
  const cartSelector = useSelector((state) => state.cart.items);
  const navigate = useNavigate();
  const [cartItem, setCartItem] = useState(cartSelector);
  //   console.log(cartSelector);
  const placeOrder = () => {
    localStorage.clear();
    dispatch(clearAllItems());
    alert("Order placed");
    navigate("/");
  };
  const manageQty = (id, q) => {
    // console.log(id, q);
    let quantity = parseInt(q) > 1 ? parseInt(q) : 1;
    const cartTemplate = cartSelector.map((items) => {
      return items.id == id ? { ...items, quantity } : items;
    });
    setCartItem(cartTemplate);
  };
  return (
    <>
      <Container>
        <Card className="my-4">
          <Card.Header className="text-muted">
            <h4 className="py-2 m-0">
              Your Cart Items
              <span style={{ fontSize: "80%", float: "right" }}>
                <Badge bg="secondary" style={{ fontWeight: 500 }}>
                  {cartItem.length} items
                </Badge>
              </span>
            </h4>
          </Card.Header>

          {cartItem.length > 0
            ? cartItem.map((items) => (
                <div key={items.id} className="my-0 border-bottom">
                  <Card.Body className="d-flex justify-content-between">
                    <div className="d-flex">
                      <div style={{ width: "100px" }}>
                        <Card.Img variant="top" src={items.thumbnail} />
                      </div>
                      <div className="px-4">
                        <Card.Title>{items.title}</Card.Title>
                        <Card.Subtitle className="mb-2 text-muted">
                          {items.category}
                        </Card.Subtitle>
                        <div>
                          <Form>
                            <Form.Control
                              type="number"
                              className="mb-2"
                              placeholder="Enter quantity"
                              onChange={(e) =>
                                manageQty(items.id, e.target.value)
                              }
                              value={items.quantity ? items.quantity : 1}
                            />
                          </Form>
                        </div>
                        <Button
                          variant="danger"
                          onClick={() => dispatch(removeItem(items))}
                          size="sm"
                        >
                          Remove
                        </Button>
                      </div>
                    </div>
                    <div>
                      <h5>
                        $
                        {(items.quantity
                          ? items.price * items.quantity
                          : items.price
                        ).toFixed(2)}
                      </h5>
                    </div>
                  </Card.Body>
                </div>
              ))
            : null}

          <Card.Footer className="text-muted d-flex justify-content-between">
            <Button variant="primary" onClick={placeOrder} size="sm">
              Place Order
            </Button>
            <div>
              <h5 className="py-2 m-0" style={{ textAlign: "right" }}>
                Total Amount : $
                {cartItem
                  .reduce(
                    (sum, item) =>
                      item.quantity
                        ? sum + item.price * item.quantity
                        : sum + item.price,
                    0
                  )
                  .toFixed(2)}
              </h5>
            </div>
          </Card.Footer>
        </Card>
      </Container>
    </>
  );
}
