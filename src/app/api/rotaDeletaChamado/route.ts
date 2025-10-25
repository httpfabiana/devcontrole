import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prismaClient from '@/lib/prisma'
import { error } from "console";

export async function PATCH(request: Request) {
  const session = await getServerSession(authOptions);

  if(!session || !session.user) {
   return NextResponse.json({ error: "Não autorizado"}, {status: 401}) 
  }

  const { id } = await request.json();

  const findTicket = await prismaClient.ticket.findFirst({
    where: {
      id: id as string
    }
  })

  console.log(findTicket);
  return NextResponse.json({ message: 'teste chamada'})
}