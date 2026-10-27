"use client"
import Image from 'next/image'
import React from 'react'
import logInImage from "@/images/logInImageCart.png"
import { FaFacebook, FaGoogle, FaShieldAlt, FaTruck } from 'react-icons/fa'
import { FaClock } from "react-icons/fa";
import { FaLock } from "react-icons/fa";
import { FaStar } from "react-icons/fa";
import { HiUserGroup } from "react-icons/hi2";

import Link from 'next/link';
import { logInSchemaType } from './login.Types';
import { Controller, useForm } from 'react-hook-form';
import { signInSchema } from './login.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { postSignIn } from '@/Services/Auth'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import {signIn} from "next-auth/react"
export default function page() {

 const router= useRouter()

    const services=[
        {icon:FaTruck, className:"text-[#6a7282] text-base font-medium", text:"Free delivery" ,key:"truck"},
         {icon:FaShieldAlt , className:"text-[#6a7282] text-base font-medium", text:"Secure Payment" ,key:"shield"},
          {icon:FaClock, className:"text-[#6a7282] text-base font-medium", text:"24/7 Support" ,key:"clock"}
    ]
    const userServices=[
               {icon:FaLock  , className:"text-[#6A7282] text-base font-medium", text:"SSL Secured" ,key:"Secured"},
      {icon:HiUserGroup   , className:"text-[#6A7282] text-base font-medium", text:"50K+ Users" ,key:"ppl"},
      {icon:FaStar   , className:"text-[#6A7282] text-base font-medium", text:"4.9 Rating" ,key:"star"},
    ]

 const form =useForm<logInSchemaType>({
    defaultValues:{
    email:"",
    password:"",
    },
    resolver:zodResolver(signInSchema)
  }
)

 async function handelSignIn(signInFormInfo:logInSchemaType){
  console.log("signInValues",signInFormInfo)

  const responsePostSignIn=await postSignIn(signInFormInfo)
  console.log("resp of postsign in in pag.tsx",responsePostSignIn )
  //console.log("resp of postsign in in pag.tsx",resppostSignIn.message )

const resp=await   signIn("credentials",{ 
   email: signInFormInfo.email,
    password: signInFormInfo.password,
      redirect: false,
    })

    console.log("resp from signIn fun",resp)
if (resp?.ok && !resp.error) {
    toast.success(  responsePostSignIn.message);
  setTimeout(() => {
  router.push("/")
  
}, 4000);
  } else {
    toast.error(responsePostSignIn.message);
  }

  

//  const resp=await postSignIn(signInFormInfo)
//  console.log("resp of postsign in in pag.tsx",resp)
//  console.log("signInFormInfo",signInFormInfo)

// const tosignin= await signIn("credentials",{ ...signInFormInfo,redirect:false})
// console.log("tosignin",tosignin)

// if(resp.message==="success"){
// toast.success(resp.message)
// setTimeout(() => {
//   router.push("/")
  
// }, 3000);

// }

// else {
//   toast.error(resp.message)
// }





}


  return (
    <>
   <div className="w-10/12 container mx-auto py-16 px-4">
  <div className="flex flex-col items-center justify-center gap-12 lg:flex-row">
   
   <div className="left">
    <div className="  image hidden relative h-96 md:block md:w-[616px]  shadow-lg mb-4  ">
      <Image
        fill
        src={logInImage}
        alt="Login fresh cart"
        className="object-cover  rounded-[16px] "
      />
    </div>

    <div className="text text-center ">
        <h2 className='text-3xl font-bold text-gray-800'> FreshCart - Your One-Stop Shop for Fresh Products</h2>
        <p className='text-lg my-3 text-gray-600'>Join thousands of happy customers who trust FreshCart for their daily grocery needs</p>

    <div className="icons">
       
       <div className="flex items-center justify-center gap-3">

       {services.map( (item)=> <div key={item.key}>
    <div className="flex items-center justify-center gap-3">
            < item.icon className="text-[#16A34A]"  />
<p className= {item.className} >{item.text}</p>

    </div>

       </div> )}
        
       </div>
    </div>

    </div>

    </div>

 

<div className="right w-full ">
  <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
    <div className="text-center p-4">
        <span className='text-3xl font-bold text-[#16A34A] capitalize'>fresh <span className='text-gray-800'>cart</span></span>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome Back!</h2>
      <p className="font-medium text-base text-[#364153]">Sign in to continue your fresh shopping experience</p>
    </div>

    <div className="btns space-y-6 my-3">
      <button className="GOOGLE w-full flex items-center gap-3 cursor-pointer justify-center border border-[#D1D5DC] rounded-[8px] h-11 hover:bg-[#F0FDF4] hover:border-2 hover:border-[#ccfcda] transition-all duration-200">
        <FaGoogle className="text-[#E7000B]" />
        Continue with Google
      </button>

      <button className="FACEBOOK w-full flex items-center gap-3 cursor-pointer justify-center border border-[#D1D5DC] rounded-[8px] h-11 hover:bg-[#F0FDF4] hover:border-2 hover:border-[#ccfcda] transition-all duration-200">
        <FaFacebook className="text-[#155DFC]" />
        Continue with Facebook
      </button>
    </div>

    <div className="divider relative w-full h-0.5 bg-gray-300/30 my-4 flex items-center before:content-['OR'] before:absolute before:top-1/2 before:left-1/2 before:-translate-1/2 before:bg-white before:px-4" />

    <form onSubmit={form.handleSubmit(handelSignIn)}>
   


 <div className='my-2'>
  
<Controller
  name="email"

  control={form.control}

  render={({ field, fieldState }) => (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel className='block text-sm font-medium text-[#364153] mb-1'  htmlFor={field.name}>Email*</FieldLabel>
      <Input
        {...field}
        id={field.name}
        aria-invalid={fieldState.invalid}
        placeholder="aLi@example.com"
        autoComplete="off"
      />
     
      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
    </Field>
  )}
/>


            </div>




 <div className="my-2">
  <Controller
    name="password"
    control={form.control}
    render={({ field, fieldState }) => (
      <Field data-invalid={fieldState.invalid}>
        <div className="flex items-center justify-between mb-1">
          <FieldLabel
            className="text-sm font-medium text-[#364153]"
            htmlFor={field.name}
          >
            Password*
          </FieldLabel>

          <Link
            href="/forgetPassword"
            className="text-sm text-green-600 hover:text-green-700 font-medium"
          >
            Forget Password?
          </Link>
        </div>

        <Input
          {...field}
          id={field.name}
          aria-invalid={fieldState.invalid}
          placeholder="create a strong password"
          autoComplete="off"
          type="password"
        />

        {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
      </Field>
    )}
  />
</div>

    

   <button 
        type="submit"
        disabled={form.formState.isSubmitting}
        className={`w-full h-10 rounded-lg my-4 flex items-center justify-center gap-3 text-white transition ${
          form.formState.isSubmitting
            ? 'bg-gray-400 cursor-not-allowed opacity-75'
            : 'bg-[#16A34A] hover:bg-[#15803D] cursor-pointer'
        }`}
      >
        <span className="font-semibold text-base">
          {form.formState.isSubmitting ? 'Signing In...' : 'Sign In'}
        </span>
      </button>

      <p className="border-t pt-10 border-gray-300/30 my-4 text-center">
        Already have an account?
        <Link href="/signup" className="px-2 text-primary-600 hover:underline font-medium text-[#16a34a]">
          Create an account
        </Link>
      </p>
      
    </form>
<div className="flex flex-row flex-wrap items-center justify-center gap-6">
  {userServices.map((item) => (
    <div key={item.key} className="flex items-center justify-center gap-2">
      <item.icon className='text-[#6A7282]' />
      <span className={item.className}>{item.text}</span>
    </div>
  ))}
</div>
    </div>
  </div>
</div>


  </div>

    </>
  )
}
