import { useState } from "react";
import "./PurchaseForm.css";
import laptopImg from "./images/laptop.jpg";
import celularImg from "./images/celular.jpg";
import audifonosImg from "./images/audifonos.jpg";

const images = {
  Laptop: laptopImg,
  Celular: celularImg,
  Audífonos: audifonosImg
};

const PurchaseForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    product: "",
    quantity: 1,
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const sendEmail = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const data = await res.json();
      alert(data.message);

      setFormData({ name: "", email: "", product: "", quantity: 1, message: "" });
    } catch (error) {
      console.error(error);
      alert("Error al enviar el correo");
    }
  };

  return (
    <div className="container">
      <form onSubmit={sendEmail} className="form">
        <h2>Compra de producto</h2>

        {formData.product && images[formData.product] && (
          <img
            src={images[formData.product]}
            alt={formData.product}
            className="product-img"
          />
        )}

        <input
          type="text"
          name="name"
          placeholder="Nombre completo"
          required
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Correo"
          required
          value={formData.email}
          onChange={handleChange}
        />

        <select
          name="product"
          required
          value={formData.product}
          onChange={handleChange}
        >
          <option value="">Selecciona un producto</option>
          <option value="Laptop">Laptop</option>
          <option value="Celular">Celular</option>
          <option value="Audífonos">Audífonos</option>
        </select>

        <input
          type="number"
          name="quantity"
          min="1"
          required
          value={formData.quantity}
          onChange={handleChange}
        />

        <textarea
          name="message"
          placeholder="Mensaje adicional"
          value={formData.message}
          onChange={handleChange}
        />

        <button type="submit">Comprar</button>
      </form>
    </div>
  );
};

export default PurchaseForm;