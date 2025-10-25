import { DateTime } from "next-auth/providers/kakao";

export interface TicketProps {
     id: string;
    name: string;
    description: string;
    status: string;
    created_at: Date | null;
    updated_at: Date | null;
    customerId: string | null;
    userId: string | null;
}