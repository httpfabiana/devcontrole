"use client"
import { FiTrash2, FiFile } from "react-icons/fi"
import { TicketProps } from "@/utils/ticket.type";
import { CustomerProps } from "@/utils/customer.type";
import { api } from '@/lib/api'
import { useRouter } from "next/navigation";
import { ModalContext } from "@/providers/modal";
import { useContext } from "react";

interface TicketItemProps {
  ticket: TicketProps;
  customer: CustomerProps | null;
}

export function TicketChamado({customer, ticket}: TicketItemProps) {
   const router = useRouter();
   const { handleModalVisible, setDetailTicket} = useContext(ModalContext)

    async function handleChangeStatus() {
      try{
       const deletarTicket = await api.patch("/api/rotaDeletaChamado", {
        id: ticket.id
       })
       router.refresh()
       console.log(deletarTicket.data)

      }catch(err) {
       console.log(err)
      }
    }

    function handleOpenModal() {
     handleModalVisible();
     setDetailTicket({
      customer: customer,
      ticket: ticket
     })
    }

  return (
   <>
    <tr className="border-b-2 border-b-slate-200 h-16 last:border-b-0 bg-slate-100">
      <td>
        {customer?.name}
     </td>  
     <td className="text-left hidden sm:table-cell">
        {ticket.created_at?.toLocaleDateString("pt-br")}
     </td>

     <td>
        <span className="bg-green-500 px-2 py-2 rounded-full text-sm font-medium">{ticket.status}</span> 
     </td>

     <td className="text-left pr-5">
      <button onClick={handleOpenModal} className="mr-3">
        <FiFile size={20} color="#3b82f6"/>
      </button>
      
      <button onClick={handleChangeStatus}>
        <FiTrash2 size={20} color="#ef4444"/>
      </button>
     </td>
    </tr>
   </>
  );
}