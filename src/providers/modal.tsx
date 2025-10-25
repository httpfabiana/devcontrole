"use client"
import {createContext, ReactNode, useState} from 'react'
import { TicketProps } from '@/utils/ticket.type'
import { CustomerProps } from '@/utils/customer.type'
import { ModalTicket } from '@/components/modal'

interface ModalContextData {
  visivel: boolean;
  handleModalVisible: () => void;
  ticket: TicketInfo | undefined;
  setDetailTicket: (detail: TicketInfo) => void;
}

interface TicketInfo {
  ticket: TicketProps;
  customer: CustomerProps | null;   
}

export const ModalContext = createContext({} as ModalContextData)

export const ModalProvider = ({ children }: {children: ReactNode}) => {
  const [visivel, setVisivel] = useState(false)
  const [ticket, setTicket] = useState<TicketInfo>()

   function handleModalVisible(){
    setVisivel(!visivel)
   }

   function setDetailTicket(detail: TicketInfo) {
    setTicket(detail)
   }

  return (
   <ModalContext.Provider value={{handleModalVisible, visivel, ticket, setDetailTicket}}>
     {visivel && <ModalTicket/>}
     {children}
   </ModalContext.Provider>
  )
}