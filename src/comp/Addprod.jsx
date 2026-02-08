import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

const Addprod = () => {
  const [data, setData] = useState({
    title: "",
    cat: "",
    price: "",
    desc: "",
    img: ""
  });

  const [msg, setMsg] = useState("");
  const navigate = useNavigate();
  useEffect(() => {
    let info = Cookies.get("logininfo");

    if (!info) {
      navigate("/login");
      return;
    }

    info = JSON.parse(info);

    if (info.role !== "admin") {
      navigate("/");
    }
  }, []);

  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  
  const handleImage = (e) => {
    setData({ ...data, img: e.target.files[0] });
  };

  // add product
  const addprod = async () => {
    let cookieData = Cookies.get("logininfo");

    if (!cookieData) {
      setMsg("Please login first");
      return;
    }

    let user = JSON.parse(cookieData);

    let formdata = new FormData();
    for (let key in data) {
      formdata.append(key, data[key]);
    }

    try {
      let res = await axios.post(
        "https://backend-ecom-3.onrender.com/addprod",
        formdata,
        {
          headers: {
            authorization: user.token
          }
        }
      );

      setMsg(res.data.msg || "Product added");
      setData({ title: "", cat: "", price: "", desc: "", img: "" });
    } catch (err) {
      console.log(err);
      setMsg("Error in Adding Product");
    }
  };

  return (
    <div className="form">
      <h2 style={{ color: "green" }}>{msg}</h2>

      <input
        type="text"
        placeholder="Enter Title"
        name="title"
        value={data.title}
        onChange={handleChange}
      />

      <input
        type="text"
        placeholder="Enter Price"
        name="price"
        value={data.price}
        onChange={handleChange}
      />

      <textarea
        name="desc"
        placeholder="Enter Description"
        value={data.desc}
        onChange={handleChange}
      />

      <select name="cat" value={data.cat} onChange={handleChange}>
        <option value="" disabled>
          Select Category
        </option>
        <option value="computers">Computers</option>
        <option value="mobiles">Mobiles</option>
        <option value="electrical">Electrical</option>
        <option value="fashion">Fashion</option>
        <option value="others">Others</option>
      </select>

      <input type="file" onChange={handleImage} />

      <button type="button" onClick={addprod}>
        Add Product
      </button>
    </div>
  );
};

export default Addprod;
