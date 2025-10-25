"use client"
import Link from "next/link"
import { FiUser, FiLogOut, FiLoader, FiLock } from "react-icons/fi"
import {signIn, signOut, useSession} from 'next-auth/react'

export function Header() {
   const { status, data } = useSession()

   async function handleSignIn(){
    signIn('google')
   }

   async function handleSignOut(){
    await signOut()
   }

   return(
      <header className="w-full flex items-center px-2 py-4 bg-white h-20 shadow-sm">
       <div className="w-full flex items-center justify-between max-w-7xl mx-auto">
        <Link href='/'>
         <h1 className="font-bold text-2xl pl-1 text-black">
           <span className="text-blue-500">DEV</span> CONTROLE
         </h1>
         </Link>

         {status === 'loading' && (
          <button className="animate-spin">
            <FiLoader size={26} color="#3c98f4"/>
          </button>
         )}

         {status === 'unauthenticated' && (
          <button onClick={handleSignIn}>
            <FiLock size={26} color="#4b5563"/>
          </button>
         )}

          {status === 'authenticated' &&  (
          <div className="flex items-baseline gap-4">
           <Link href='/dashboard'>
            <FiUser size={26} color="#358fd0"/>
           </Link>

           <button onClick={handleSignOut}>
            <FiLogOut size={26} color="#d64b36"/>
           </button>
          </div>
         )}
      </div>
     </header>
   )
}