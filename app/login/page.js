"use client"
import {useState} from 'react'
import { loginWithEmail } from '../core/authLogic';
import { useRouter } from 'next/navigation';
export default function LoginPage(){
  const [email,setEmail] = useState();
  const [password,setPassword] = useState();
   const router = useRouter();

  return <div className='flex flex-col min-h-screen justify-center items-center text-black dark:bg-gray-800 dark:text-white'>
   <div className='rounded-2xl w-[400px] h-[600px] border-2 border-black dark:border-white flex flex-col justify-center items-center bg-amber-10 dark:bg-gray-600'>
    
    <h1 className='text-4xl font-serif font-bold'>Login page</h1><br />
    
    <input id="email" placeholder="Email" className='p-2 m-2 border rounded-xl'
     onChange={(event)=> setEmail(event.target.value)}/> <br />
    
    <input id="password" placeholder="Password" className='p-2 m-2 border rounded-xl'
    onChange={(event)=> setPassword(event.target.value)}/> <br />
    
    <button type="button" className='bg-blue-500 rounded-xl p-2 m-2 w-[300px]'
     onClick={async(event)=> {
        await loginWithEmail(email,password)
        router.push('/dashboard')
     }}
    >Login</button>

   </div>
  </div>
}