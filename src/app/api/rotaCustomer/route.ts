import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import PrismaClient  from "@/lib/prisma";

export async function POST(request: Request) {

  const session = await getServerSession(authOptions);
  if(!session || !session.user) {
   return NextResponse.json({ message: "Não Autorizado" }, { status: 401 }); 
  }

  const { name, email, phone, address, userId } = await request.json();

  try{
    await PrismaClient.customer.create({
      data: {
        name,
        email,
        phone,
        address: address ? address : " ",
        userId: userId
      }   
    })

    return NextResponse.json({ message: "Cliente cadastrado com sucesso" }, { status: 201 });

  }catch(error){
    return NextResponse.json({ message: "Erro ao criar cliente" }, { status: 400 });
  }
   
}