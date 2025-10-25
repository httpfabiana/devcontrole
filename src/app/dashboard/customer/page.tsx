import { Container } from "@/components/container";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { CardCliente } from "./components/cardCliente";
import prismaClient from '@/lib/prisma'

export default async function Customer() {
  const session = await getServerSession(authOptions);

  if(!session || !session.user){
    redirect("/")
  }

   const listadoCustomer = await prismaClient.customer.findMany({
    where: {
      userId: session.user.id
    }
   })

  return (
   <Container>
    <main className="mt-9 mb-2">
     <div className="flex items-center justify-between">
      <h1 className="text-3xl font-bold">Meus clientes</h1>
      <Link href='/dashboard/customer/novoCliente' className="bg-blue-500 text-white px-4 py-1 rounded-md hover:bg-blue-600 transition">
        Novo cliente
      </Link>
     </div>

     <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-2">
         {listadoCustomer.map(customer => (
           <CardCliente key={customer.id} customer={customer} /> 
         ))}
     </section>

     {listadoCustomer.length === 0 && (
      <h1 className="text-gray-600">Você não possui clientes cadastrados.</h1>
     )}
    </main>
   </Container>
  )
}