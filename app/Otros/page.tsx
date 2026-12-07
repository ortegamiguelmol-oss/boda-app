"use client";

import { useEffect, useState } from "react";


export default function Otros() {


  const [cancion, setCancion] = useState("");
  const [lista, setLista] = useState<string[]>([]);
  const [ibanCopiado, setIbanCopiado] = useState(false);

function copiarIBAN() {

  const iban = "ES74 0081 2714 1500 2437 8056";

  navigator.clipboard.writeText(iban);

  setIbanCopiado(true);

  setTimeout(() => {
    setIbanCopiado(false);
  }, 2000);

}

  async function cargarCanciones() {

  const res = await fetch("/api/canciones");

  const datos: string[] = await res.json();

  const cancionesUnicas = datos.filter(
    (cancion, index, array) =>
      index === array.findIndex(
        (otra) =>
          otra.trim().toLowerCase() ===
          cancion.trim().toLowerCase()
      )
  );

  setLista(cancionesUnicas);

}



  useEffect(() => {

    cargarCanciones();

  }, []);





async function enviarCancion(e: React.FormEvent<HTMLFormElement>) {

  e.preventDefault();


  const respuesta = await fetch(
    "/api/canciones",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        cancion
      })
    }
  );


  if (!respuesta.ok) {

    alert("Error guardando la canción");
    return;

  }



  await fetch(
    "https://formsubmit.co/ajax/checacarmen25@gmail.com",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({

        sugerencias: cancion,

        _subject: "Sugerencias de música"

      })
    }
  );


  setCancion("");

  cargarCanciones();


  alert("¡Canción añadida! 🎵");

}





  return (
    <main className="min-h-screen bg-[#faf6f1] px-6 py-10">


      <h1 className="text-5xl text-center font-serif text-gray-800 mb-10">
        ∀😉 Otros
      </h1>




      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-lg p-8">


        <h2 className="text-3xl font-serif text-gray-800 text-center">
          Sugerencias de música 🎵
        </h2>


        <p className="text-gray-600 text-center mt-4">
          Ayúdanos a crear la fiesta perfecta.
          Déjanos tus canciones favoritas.
        </p>




        <form

          action="https://formsubmit.co/checacarmen25@gmail.com"

          method="POST"

          onSubmit={enviarCancion}

          className="mt-8 flex flex-col gap-5"

        >


          <input

            type="hidden"

            name="_subject"

            value="Sugerencias de música"

          />



          <textarea

            name="sugerencias"

            value={cancion}

            onChange={(e)=>setCancion(e.target.value)}

            placeholder="Ejemplo: La Macarena, Viva la Vida, alguna canción especial..."

            rows={6}

            required

            className="
            rounded-2xl
            border
            p-4
            text-gray-800
            "

          />




          <button

            type="submit"

            className="
            bg-pink-600
            text-white
            px-10
            py-3
            rounded-full
            shadow-lg
            hover:bg-pink-700
            transition
            "

          >

            Enviar sugerencia

          </button>



        </form>


      </div>





      <div className="flex justify-center mt-12">


        <a

          href="/"

          className="
          bg-pink-600
          text-white
          px-10
          py-3
          rounded-full
          shadow-lg
          hover:bg-pink-700
          transition
          "

        >

          Volver al menú principal

        </a>


      </div>






      {/* LISTA DE CANCIONES AL FINAL */}


      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-lg p-8 mt-12">


        <h2 className="text-3xl font-serif text-gray-800 text-center">

          🎵 Canciones sugeridas

        </h2>



        <ul className="mt-6 space-y-3">


          {

            lista.map((cancion,index)=>(

              <li

                key={index}

                className="
                bg-[#faf6f1]
                rounded-xl
                px-5
                py-3
                text-gray-800
                "

              >

                🎶 {cancion}


              </li>


            ))

          }


        </ul>


      </div>


    {/* REGALOS */}

{/* CÓDIGO DE VESTIMENTA */}

<div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-lg p-8 mt-12">

  <img
    src="/Vestimenta.jpg"
    alt="Código de vestimenta"
    className="w-full h-auto rounded-2xl mx-auto"
  />

</div>

<div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-lg p-8 mt-12">

  <h2 className="text-3xl font-serif text-gray-800 text-center">
    🎁 Regalo
  </h2>


  <p className="text-gray-600 text-center mt-6 leading-relaxed">
    Vuestra compañía en esta nueva etapa que comenzamos es nuestro mejor regalo.
    <br />
    ¡Gracias por ser parte de este nuevo camino!
  </p>


  <p className="text-gray-600 text-center mt-6 leading-relaxed">
    No obstante, si deseáis tener un detalle con nosotros,
    os facilitamos nuestro número de cuenta.
  </p>



  <div className="mt-8 flex flex-col items-center gap-4">


    <p className="text-gray-800 font-semibold text-lg text-center break-all">
      ES74 0081 2714 1500 2437 8056
    </p>


    <button

      onClick={copiarIBAN}

      className="
      bg-pink-600
      text-white
      px-8
      py-3
      rounded-full
      shadow-lg
      hover:bg-pink-700
      transition
      "

    >

      {
        ibanCopiado
        ? "✅ IBAN copiado"
        : "📋 Copiar IBAN"
      }

    </button>


  </div>


</div>
<div className="flex justify-center mt-12">


        <a

          href="/"

          className="
          bg-pink-600
          text-white
          px-10
          py-3
          rounded-full
          shadow-lg
          hover:bg-pink-700
          transition
          "

        >

          Volver al menú principal

        </a>


      </div>

    </main>
  );
}