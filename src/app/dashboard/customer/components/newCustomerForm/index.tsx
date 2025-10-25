"use client";
import { useForm } from "react-hook-form";
import {z} from 'zod'
import {zodResolver} from '@hookform/resolvers/zod'
import { Input } from "@/components/input";
import { api } from "@/lib/api";
import { useRouter } from "next/navigation";


const schema = z.object({
  name: z.string().min(2, {message: 'O campo nome e obrigatorio'}),
  email: z.string().email("Digite um email valido").min(1, {message: 'O campo email e obrigatorio'}),
  phone: z.string().refine((value) => {
    return /^\d{10,11}$/.test(value);
  }, {
    message: 'O numero de telefone deve estar (DD) 994712415'
  }),
  address: z.string()
});


type FormData = z.infer<typeof schema>

export function NewCustomerForm({ idUser}: {idUser: string}) {
  const {register, handleSubmit, formState: {errors}} = useForm<FormData>({
    resolver: zodResolver(schema)
  })
   const router = useRouter();

   async function handleRegisterCustomer(data: FormData) {
    const cadastrarUser = await api.post("/api/rotaCustomer", {
      name: data.name,
      email: data.email,
      phone: data.phone,
      address: data.address,
      userId: idUser
    }) 

    router.refresh();
    router.replace("/dashboard/customer");
   
   }

  return (
   <form onSubmit={handleSubmit(handleRegisterCustomer)} className="flex flex-col mt-6">
     <label className="mb-1 text-lg font-medium">Nome completo</label>
     <Input
      type="text"
      name="name"
      placeholder="Digite o nome completo..."
      error={errors.name?.message}
      register={register}
     />

     <section className="flex gap-2 my-2 flex-col sm:flex-row">
      <div className="flex-1">
       <label className="mb-1 text-lg font-medium">Email</label>
       <Input
       type="email"
       name="email"
       placeholder="Digite o email..."
       error={errors.email?.message}
       register={register}
       />
      </div>

      <div className="flex-1">
       <label className="mb-1 text-lg font-medium">Telefone</label>
       <Input
       type="number"
       name="phone"
       placeholder="Ex: (DD) 994712415"
       error={errors.phone?.message}
       register={register}
       />
      </div>
     </section>

       <label className="mb-1 text-lg font-medium">Endereço completo</label>
       <Input
       type="text"
       name="address"
       placeholder="Digite o endereço do cliente..."
       error={errors.address?.message}
       register={register}
     />

     <button type="submit" className="bg-blue-500 my-4 px-2 h-11 rounded text-white font-bold cursor-pointer">
       Cadastar
     </button>
   </form>
  )
}