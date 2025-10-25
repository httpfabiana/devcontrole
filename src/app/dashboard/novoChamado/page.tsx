import { Container } from "@/components/container";
import Link from "next/link";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import prismaClient from '@/lib/prisma'

export default async function NovoChamado() {
   const session = await getServerSession(authOptions);

    if(!session || !session.user){
      redirect("/")
    }

     const buscarCliente = await prismaClient.customer.findMany({
      where: {
        userId: session.user.id
       }
     })

     async function handleRegisterTicket(formData: FormData) {
      "use server"

      const name = formData.get("name")
      const description = formData.get("description")
      const customerId = formData.get("customer")

      if(!name || !description || !customerId) return;

      await prismaClient.ticket.create({
        data: {
          name: String(name),
          description: String(description),
          customerId: String(customerId),
          status: "Aberto",
          userId: session?.user.id
        }
      })
      redirect("/dashboard")
    }

  return (
    <Container>
     <main className="mt-9 mb-2">
      <div className="flex items-center gap-3">
       <Link href='/dashboard' className="text-white px-4 py-1 rounded bg-gray-900">
         Volta
       </Link> 
       <h1 className="text-3xl font-bold">Novo Chamado</h1>
      </div>  

      <form action={handleRegisterTicket} className="flex flex-col mt-6">
        <label className="mb-1 font-medium text-lg">Nome do chamado</label>
        <input
         className="w-full border-2 rounded-md px-2 mb-2 h-11"
         type="text"
         placeholder="Digite o nome do chamdo"
         required
         name="name"
        />

         <label className="mb-1 font-medium text-lg">Descreva o problema:</label>
          <textarea
            className="w-full border-2 rounded-md px-2 mb-2 h-32 resize-none"
            placeholder="Descreva o problema"
            required
            name="description"
          />

         {buscarCliente.length !== 0 && (
          <>
           <label>Selecione o cliente:</label>
             <select name="customer" className="w-full border-2 rounded-md px-2 mb-2 h-11 bg-white" required>
              {buscarCliente.map(customer => (
               <option key={customer.id} value={customer.id}>
                {customer.name}
               </option> 
              ))}
          </select>
          </>
         )}

         {buscarCliente.length === 0 && (
          <Link href='/dashboard/customer/novoCliente'>
           Você não possui clientes cadastrados. <span className="text-blue-500 font-medium">Cadastrar cliente</span>
          </Link>
         )}

        <button type="submit" className="bg-blue-500 text-white font-bold px-2 h-11 rounded-md my-4 cursor-pointer">
          Cadastrar
        </button>
      </form>
     </main>   
    </Container>
  )  
}