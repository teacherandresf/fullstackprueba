"use client";
import { useState } from "react";
export default function CreateContact() {
  const [nombreN, setNombreN] = useState("");
  const [apellidosN, setApellidosN] = useState("");
  const [correoN, setCorreoN] = useState("");
  const [fechaNacimientoN, setFechaNacimientoN] = useState("");
  const [numeroTelefonoN, setNumeroTelefonoN] = useState("");

  async function handleSubit(e) {
    e.preventDefault();

    if (
      nombreN != "" &&
      apellidosN != "" &&
      correoN != "" &&
      fechaNacimientoN != "" &&
      numeroTelefonoN != ""
    ) {
      const response = await fetch("/api/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contacto: {
            nombre: nombreN,
            apellidos: apellidosN,
            correo: correoN,
            numero_telefono: numeroTelefonoN,
            fecha_nacimiento: fechaNacimientoN,
          },
        }),
      });

      setFechaNacimientoN("");
      setCorreoN("");
      setApellidosN("");
      setNombreN("");
      setNumeroTelefonoN("");
    } else {
      window.alert("Algún campo es nulo");
    }
  }

  return (
    <div>
      <form onSubmit={handleSubit}>
        <label>
          Nombre:
          <input
            type="text"
            value={nombreN}
            onChange={(e) => setNombreN(e.target.value)}
            required
          />
        </label>
        <label>
          Apellidos:
          <input
            type="text"
            value={apellidosN}
            onChange={(e) => setApellidosN(e.target.value)}
            required
          />
        </label>
        <label>
          Fecha nacimiento:
          <input
            type="text"
            value={fechaNacimientoN}
            onChange={(e) => setFechaNacimientoN(e.target.value)}
            required
          />
        </label>
        <label>
          Correo:
          <input
            type="email"
            value={correoN}
            onChange={(e) => setCorreoN(e.target.value)}
            required
          />
        </label>
        <label>
          Número de teléfono:
          <input
            type="number"
            value={numeroTelefonoN}
            onChange={(e) => setNumeroTelefonoN(e.target.value)}
            required
          />
        </label>
        <input type="submit" value="Crear" />
      </form>
    </div>
  );
}
