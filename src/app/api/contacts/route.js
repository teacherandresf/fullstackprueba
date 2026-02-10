import { createClient } from "@supabase/supabase-js";
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

export async function GET(request) {
  const { data: contacts, error } = await supabase
    .from("contacto")
    .select("*")
    .order("nombre", { ascending: true });

  return new Response(JSON.stringify(contacts), {
    status: 200,
    header: { "Content-Type": "application/json" },
  });
}

export async function DELETE(request) {
  const body = await request.json();
  const id = body.id;

  const { data: deleteData, error } = await supabase
    .from("contacto")
    .delete()
    .eq("id", id);

  if (error) {
    return new Response(JSON.stringify(error), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  return new Response(
    JSON.stringify({ success: "Contacto eliminado con éxito" }),
    { status: 200 },
  );
}

export async function POST(request) {
  /**
   * body.contacto.nombre
   * {
   *  "contacto": {
   *  "nombre": "Juanito",
   * "apellidos": "fernández"}
   * }
   */

  const body = await request.json();
  const contacto = body.contacto;

  if (
    contacto.nombre != "" &&
    contacto.nombre &&
    contacto.apellidos != "" &&
    contacto.apellidos &&
    contacto.correo != "" &&
    contacto.correo &&
    contacto.numero_telefono != "" &&
    contacto.numero_telefono &&
    contacto.fecha_nacimiento != "" &&
    contacto.fecha_nacimiento
  ) {
    const { data: postData, error } = await supabase
      .from("contacto")
      .insert(contacto);

    if (error) {
      return new Response(JSON.stringify(error), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(
      JSON.stringify({ success: "Contacto agregado con éxito" }),
      { status: 200 },
    );
  } else {
    return new Response(JSON.stringify({ error: "Hay algun campo vacío" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }
}

export async function PUT(request) {
  const body = await request.json();

  /**
   * {
   *  "id": 2,
   *  "contacto" : {
   *      "nombre": "balkshdad"
   *      ...
   * }
   * }
   */

  const id = body.id;

  const { data: updateData, error } = await supabase
    .from("contacto")
    .update(body.contacto)
    .eq("id", id);

  if (error) {
    return new Response(JSON.stringify(error), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  return new Response(
    JSON.stringify({ success: "Contacto actualizado con éxito" }),
    { status: 200 },
  );
}
