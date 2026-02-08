import React, { useEffect, useContext, useState } from "react";
import axios from "axios";
import Cookies from "js-cookie";
import Ct from "./Ct.jsx";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const [cart, setCart] = useState([]);
  const [f, setF] = useState(false);
  const navigate = useNavigate();
  const obj = useContext(Ct);

  // 🔹 FETCH CART ITEMS
  useEffect(() => {
    let x = Cookies.get("logininfo");

    if (x !== undefined) {
      let y = JSON.parse(x);
      obj.updstate(y);

      axios
        .get(
          `https://backend-ecom-3.onrender.com/getcartitems/${y.uid}`,
          { headers: { authorization: y.token } }
        )
        .then((res) => {
          setCart(res.data);
          obj.updstate({ ...y, count: res.data.length });
          Cookies.set(
            "logininfo",
            JSON.stringify({ ...y, count: res.data.length })
          );
        })
        .catch(() => {
          navigate("/login");
        });
    } else {
      navigate("/login");
    }
  }, []);

  // 🔹 INCREASE QTY
  const inccartqty = (cid) => {
    let token = JSON.parse(Cookies.get("logininfo")).token;

    axios
      .get(
        `https://backend-ecom-3.onrender.com/inccartqty/${cid}`,
        { headers: { authorization: token } }
      )
      .then(() => setF(!f));
  };

  // 🔹 DECREASE QTY
  const deccartqty = (cid, qty) => {
    let token = JSON.parse(Cookies.get("logininfo")).token;

    if (qty > 1) {
      axios
        .get(
          `https://backend-ecom-3.onrender.com/deccartqty/${cid}`,
          { headers: { authorization: token } }
        )
        .then(() => setF(!f));
    } else {
      deletecartitem(cid);
    }
  };

  // 🔹 DELETE ITEM
  const deletecartitem = (cid) => {
    let token = JSON.parse(Cookies.get("logininfo")).token;

    axios
      .delete(
        `https://backend-ecom-3.onrender.com/deletecartitem/${cid}`,
        { headers: { authorization: token } }
      )
      .then(() => setF(!f));
  };

  return (
    <div>
      {cart.length === 0 && (
        <h2 style={{ color: "orangered" }}>Your Cart is Empty</h2>
      )}

      {cart.length > 0 && (
        <div className="cartcon">
          {cart.map((item) => (
            <div className="cartitem" key={item._id}>
              <img
                src={`https://backend-ecom-3.onrender.com/${item.img}`}
                alt={item.title}
              />

              <div className="info">
                <h3>{item.title}</h3>
                <p>Price: {item.price}</p>

                <p>
                  <button onClick={() => deccartqty(item._id, item.qty)}>
                    -
                  </button>
                  {item.qty}
                  <button onClick={() => inccartqty(item._id)}>+</button>
                </p>

                <p>Total: {item.price * item.qty}</p>
              </div>

              <button onClick={() => deletecartitem(item._id)}>
                Remove
              </button>
            </div>
          ))}
        </div>
      )}

      {cart.length > 0 && (
        <div className="carttotal">
          <h2>
            Cart Total:{" "}
            {cart.reduce(
              (prev, item) => prev + item.price * item.qty,
              0
            )}
          </h2>
        </div>
      )}
    </div>
  );
};

export default Cart;
