"use client";
import { use, useState, useEffect } from "react";
export default function Contact({ params }) {
  const { id } = use(params);
  const [contacto, setContacto] = useState({});
  const [isEditing, setIsEditing] = useState(false);

  async function fetchContact() {
    //   /api/contact/contactuser?id=1
    const url = "/api/contacts/contactuser?id=" + id;
    const response = await fetch(url);
    const body = await response.json();

    setContacto(body);
  }

  useEffect(() => {
    fetchContact();
    console.log(contacto);
  }, []);

  async function handleUpdate(e) {
    e.preventDefault();

    const response = await fetch("/api/contacts", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: id,
        contacto: contacto,
      }),
    });
    setIsEditing(false);
    fetchContact();
  }

  if (isEditing) {
    return (
      <form onSubmit={handleUpdate}>
        <label>
          Nombre:
          <input
            type="text"
            value={contacto.nombre}
            onChange={(e) =>
              setContacto({ ...contacto, nombre: e.target.value })
            }
            required
          />
        </label>
        <label>
          Apellidos:
          <input
            type="text"
            value={contacto.apellidos}
            onChange={(e) =>
              setContacto({ ...contacto, apellidos: e.target.value })
            }
            required
          />
        </label>
        <label>
          Fecha nacimiento:
          <input
            type="text"
            value={contacto.fecha_nacimiento}
            onChange={(e) =>
              setContacto({ ...contacto, fecha_nacimiento: e.target.value })
            }
            required
          />
        </label>
        <label>
          Correo:
          <input
            type="email"
            value={contacto.correo}
            onChange={(e) =>
              setContacto({ ...contacto, correo: e.target.value })
            }
            required
          />
        </label>
        <label>
          Número de teléfono:
          <input
            type="number"
            value={contacto.numero_telefono}
            onChange={(e) =>
              setContacto({ ...contacto, numero_telefono: e.target.value })
            }
            required
          />
        </label>
        <input type="submit" value="Guardar" />
      </form>
    );
  } else {
    return (
      <div>
        Nombre: {contacto.nombre}
        Apellidos: {contacto.apellidos}
        Número de teléfono: {contacto.numero_telefono}
        Fecha de nacimiento: {contacto.fecha_nacimiento}
        Correo: {contacto.correo}
        <button onClick={() => setIsEditing(!isEditing)}>Editar</button>
      </div>
    );
  }
}
