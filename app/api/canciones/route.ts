import { NextResponse } from "next/server";
import { list, put } from "@vercel/blob";


const ARCHIVO = "canciones.json";



export async function GET() {

  try {

    const archivos = await list({
      prefix: ARCHIVO
    });


    if (archivos.blobs.length === 0) {

      return NextResponse.json([]);

    }


    const respuesta = await fetch(
      archivos.blobs[0].url
    );


    const canciones = await respuesta.json();


    return NextResponse.json(canciones);


  } catch {

    return NextResponse.json([]);

  }

}





export async function POST(request: Request) {


  const { cancion } = await request.json();


  if (!cancion) {

    return NextResponse.json(
      {error:"Canción vacía"},
      {status:400}
    );

  }



  let canciones:string[] = [];



  try {

    const archivos = await list({
      prefix: ARCHIVO
    });


    if(archivos.blobs.length>0){

      const respuesta = await fetch(
        archivos.blobs[0].url
      );

      canciones = await respuesta.json();

    }


  } catch {}



  canciones.push(cancion);



  canciones = canciones
    .map(c=>c.trim())
    .filter(Boolean)
    .sort((a,b)=>a.localeCompare(b));




  await put(
    ARCHIVO,
    JSON.stringify(canciones),
    {
      access:"public",
      allowOverwrite:true
    }
  );



  return NextResponse.json({
    ok:true
  });


}