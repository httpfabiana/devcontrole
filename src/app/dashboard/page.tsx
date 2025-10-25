//essa page por padrão ela gira no lado do servidor a gente usar getServer;

import { Container } from "@/components/container";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { TicketChamado } from "./components/ticketChamado";
import prismaClient from '@/lib/prisma'

export default async function Dashboard() {
   const session = await getServerSession(authOptions);

   if(!session || !session.user){
    redirect("/")
   }
  
   const listarTickets = await prismaClient.ticket.findMany({
    where: {
      userId: session.user.id,
      status: "Aberto"
    },
    include: {
      customer: true
    }
   })


  return (
    <Container>
     <main className="mt-9 mb-2">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Chamados</h1>
        <Link href="/dashboard/novoChamado" className="bg-blue-500 text-white px-4 py-1 rounded-md hover:bg-blue-600 transition">
          Abrir chamdo
        </Link>
      </div>

      <table className="min-w-full my-2">
        <thead>
          <tr>
            <th className="font-medium text-left pl-1">Cliente</th>
            <th className="font-medium text-left hidden sm:block pr-6">Data CADASTRO</th>
            <th className="font-medium text-left">STATUS</th>
            <th className="font-medium text-left pr-5">#</th>
          </tr>
        </thead>
        
        <tbody>
         {listarTickets.map(ticket => (
          <TicketChamado key={ticket.id} customer={ticket.customer} ticket={ticket}/>
         ))}
        </tbody>
      </table>

      {listarTickets.length === 0 && (
        <h1 className="px-2 text-gray-600">Nenhum ticket aberto foi encontrado...</h1>
      )}
     </main> 
    </Container>
  );
}