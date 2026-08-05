import { put, list } from "@vercel/blob";
import { Resend } from "resend";
import { NextResponse } from "next/server";


const ARCHIVO = "canciones.json";


const resend = new Resend(
  process.env.RESEND_API_KEY
);



async function obtenerCanciones() {

  try {

    const blobs = await list();

    const archivo = blobs.blobs.find(
      (blob) => blob.pathname === ARCHIVO
    );


    if (!archivo) {

      return [];

    }


    const respuesta = await fetch(
      archivo.url,
      {
        cache: "no-store"
      }
    );


    return await respuesta.json();


  } catch (error) {

    console.log(error);

    return [];

  }

}





export async function GET() {

  const canciones = await obtenerCanciones();

  return NextResponse.json(
    canciones
  );

}







export async function POST(
  request: Request
) {


  try {


    const datos = await request.json();


    const nuevaCancion =
      datos.cancion?.trim();



    if (!nuevaCancion) {

      return NextResponse.json(
        {
          error: "Canción vacía"
        },
        {
          status:400
        }
      );

    }



    let canciones =
      await obtenerCanciones();



    canciones.push(
      nuevaCancion
    );



    canciones =
      canciones.sort(
        (a:string,b:string)=>
        a.localeCompare(b)
      );





    await put(

      ARCHIVO,

      JSON.stringify(
        canciones
      ),

      {

        access:"public",

        addRandomSuffix:false,

        allowOverwrite:true

      }

    );





    await resend.emails.send({

      from:
      "Boda Carmen y Miguel <onboarding@resend.dev>",


      to:
      [
        "checacarmen25@gmail.com"
      ],


      subject:
      "🎵 Nueva lista de canciones de boda",


      html:

      `

      <h2>🎵 Canciones sugeridas para la boda</h2>


      <p>
      Lista actualizada:
      </p>


      <ul>

      ${
        canciones.map(
          (c:string)=>
          `<li>${c}</li>`
        ).join("")
      }

      </ul>

      `

    });





    return NextResponse.json(
      {
        ok:true,
        canciones
      }
    );



  } catch(error) {


    console.log(error);


    return NextResponse.json(

      {
        error:"Error interno"
      },

      {
        status:500
      }

    );


  }


}