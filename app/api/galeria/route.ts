import { NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";


// OBTENER FOTOS
export async function GET() {
  try {
    const resultado = await cloudinary.search
      .expression("folder:boda")
      .sort_by("created_at", "desc")
      .max_results(100)
      .execute();


    const fotos = resultado.resources.map((foto: any) => ({
      id: foto.asset_id,
      url: foto.secure_url,
    }));


    return NextResponse.json(fotos);

  } catch (error) {

    console.error(error);

    return NextResponse.json(
      { error: "Error obteniendo fotos" },
      { status: 500 }
    );

  }
}



// SUBIR FOTO
export async function POST(request: Request) {

  try {

    const formData = await request.formData();

    const archivo = formData.get("foto") as File;


    if (!archivo) {

      return NextResponse.json(
        { error: "No se ha recibido ninguna foto" },
        { status: 400 }
      );

    }


    const buffer = Buffer.from(
      await archivo.arrayBuffer()
    );



    const subida = await new Promise<any>(
      (resolve, reject) => {

        cloudinary.uploader.upload_stream(
          {
            folder: "boda",
            resource_type: "image",
          },

          (error, result) => {

            if (error) {
              reject(error);
            } else {
              resolve(result);
            }

          }

        ).end(buffer);

      }
    );



    return NextResponse.json({

      ok: true,

      url: subida.secure_url,

    });


  } catch (error) {

    console.error(error);


    return NextResponse.json(
      { error: "Error subiendo foto" },
      { status: 500 }
    );

  }

}