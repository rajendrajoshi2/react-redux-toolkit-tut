import { Card, Button, Container } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "./redux/slice";
import { useEffect } from "react";
import { fetchProducts } from "./redux/productSlice";

function Product() {
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchProducts());
  }, []);
  const productSelector = useSelector((state) => state.products.items);
  // console.log(selector.products.items);
  const cartSelector = useSelector((state) => state.cart.items);

  return (
    <>
      <Container>
        <div className="row">
          {productSelector.length &&
            productSelector.map((items) => (
              <div key={items.id} className="col col-lg-1 col-xl-4 mb-4">
                <Card>
                  <Card.Img variant="top" src={items.thumbnail} />
                  <Card.Body>
                    <Card.Title>{items.title}</Card.Title>
                    <Card.Subtitle className="mb-2 text-muted">
                      {items.category}
                    </Card.Subtitle>
                    <h4>${items.price}</h4>
                    <Card.Text>{items.description}</Card.Text>
                    <div className="d-grid gap-2">
                      {cartSelector.find(
                        (cartItem) => cartItem.id === items.id
                      ) ? (
                        <Button
                          variant="danger"
                          onClick={() => dispatch(removeItem(items))}
                          size="small"
                        >
                          Remove From Card
                        </Button>
                      ) : (
                        <Button
                          variant="primary"
                          size="small"
                          onClick={() => dispatch(addItem(items))}
                        >
                          Add to Card
                        </Button>
                      )}
                    </div>
                  </Card.Body>
                </Card>
              </div>
            ))}
        </div>
      </Container>
    </>
  );
}

export default Product;
