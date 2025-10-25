import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import PrismaClient  from "@/lib/prisma";

export async function DELETE(request: Request) {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    return NextResponse.json({ message: "Não Autorizado" }, { status: 401 }); 
  }

  const { searchParams} = new URL(request.url);
  const userId = searchParams.get("id");

  if(!userId) {
    return NextResponse.json({ message: "ID do cliente é obrigatório." }, { status: 400 });
  }

  const deletaTickets = await PrismaClient.ticket.findMany({
    where: {
      customerId: userId
    }
  })

    if(deletaTickets){
      return NextResponse.json({ message: "Falhar ao deleta cliente." }, { status: 400 });   
    }

  try{
     await PrismaClient.customer.delete({
       where: {
        id: userId as string
       }
     })

     return NextResponse.json({ message: "Cliente deletado com sucesso." }, { status: 200 });

  }catch(error) {
   console.log(error)
    return NextResponse.json({ message: "Erro ao deletar cliente." }, { status: 400 }); 
  }
}