export default function Timeline() {

  const momentos = [
    {
      hora: "12:00",
      titulo: "Salida del autobús",
      descripcion: "Salida del autobús desde el punto de encuentro, situado frente al IAACC Pablo Serrano, con destino al lugar de la ceremonia."
    },
    {
      hora: "13:00",
      titulo: "Ceremonia",
      descripcion: "Comienza la ceremonia de la boda en la Iglesia de Nuestra Señora de los Ángeles en el municipio de Pedrola."
    },
    {
      hora: "14:15",
      titulo: "Cóctel",
      descripcion: "Tiempo para picar algo, tomar la primera cerveza y empezar a ponernos al día en los jardines del palacio de los Duques de Villahermosa."
    },
    {
      hora: "16:30",
      titulo: "Banquete",
      descripcion: "Nos sentamos a comer, beber y disfrutar con calma."
    },
    {
      hora: "19:30",
      titulo: "Fiesta, baile y barra libre😉",
      descripcion: "Apertura de la pista de baile, música y copas, ¡hasta que el cuerpo aguante (o el bus autobús nos lleve de vuelta)!."
    },
    {
      hora: "23:45",
      titulo: "Autobús de vuelta",
      descripcion: "Salida de los autobuses con destino a Zaragoza."
    }
  ];


  return (
    <main className="min-h-screen bg-[#faf6f1] px-6 py-10">

      {/* TÍTULO */}
      <h1 className="text-5xl text-center font-serif text-gray-800 mb-10">
        🕒 Timeline de la boda
      </h1>


      {/* 1. IMAGEN */}
      <div className="max-w-5xl mx-auto mb-12 flex justify-center">

        <img
          src="/Timeline.jpg"
          alt="Timeline de la boda"
          className="w-full max-w-5xl rounded-3xl shadow-xl h-auto"
        />

      </div>


      {/* 2. MOMENTOS IMPORTANTES */}
      <div className="max-w-3xl mx-auto mb-16 space-y-6">

        {momentos.map((momento, index) => (

          <div
            key={index}
            className="
            bg-white
            rounded-3xl
            shadow-lg
            p-6
            "
          >

            <p className="text-pink-600 text-2xl font-bold">
              {momento.hora}
            </p>

            <h2 className="text-2xl font-serif text-gray-800 mt-2">
              {momento.titulo}
            </h2>

            <p className="mt-2 text-gray-600">
              {momento.descripcion}
            </p>

          </div>

        ))}

      </div>


      {/* BOTÓN VOLVER */}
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