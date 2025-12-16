import { useState } from "react";
import Header from "./Header";
import { Button, Container } from "react-bootstrap";
import Product from "./Product";
import { clearAllItems } from "./redux/slice";
import { useDispatch } from "react-redux";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Cart from "./Cart";

function App() {
  const dispatch = useDispatch();
  return (
    <>
      <BrowserRouter>
        <Header />
        <Container className="pt-4 mt-4">
          <div className="row my-4">
            <div className="col">
              <h4>React redux toolkit tutorials</h4>
            </div>
            <div className="col-auto">
              <Button
                variant="outline-primary"
                onClick={() => dispatch(clearAllItems())}
              >
                Clear Cart
              </Button>
            </div>
          </div>
        </Container>
        <Routes>
          <Route path="/cart" element={<Cart />} />
          <Route path="/" element={<Product />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
