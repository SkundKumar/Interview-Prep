"use client"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { email, z } from "zod"
import { Button } from "@/components/ui/button"
import {Form} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import Image from "next/image"
import Link from "next/link"
import { toast } from "sonner"
import FormField from "./FormField"
import { useRouter } from "next/navigation"


const authFormSchema = (type: FormType) => {
    return z.object({
        name: type === 'sign-up'? z.string().min(3) : z.string().optional(),
        email: z.string().email(),
        password: z.string().min(8),

    })
}
const AuthForm = ({type}: {type: FormType}) => {
    const router = useRouter()
    const formSchema = authFormSchema(type)
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
          name: "",
          email:"",
          password:""
        },
      })
     
      // 2. Define a submit handler.
      function onSubmit(values: z.infer<typeof formSchema>) {
       try {
        if(type === 'sign-up'){
            toast.success('Account Created, Please Sign In. :)')
            router.push('/sign-in')
        }else{
            toast.success('Sign In successful')
            router.push('/')
        }
        
       } catch (error) {
        console.log(error);
        toast.error(`There was an error: ${error}`)
       }
      }
      const isSignIn = type === 'sign-in'
  return (
    <div className="lg:min-w-[566px] rounded-2xl border border-white/10 bg-white/10 backdrop-blur-sm supports-[backdrop-filter]:bg-primary-100/5 shadow-lg ">
        <div className="flex flex-col gap-6  py-14 px-10">
            <div className="flex gap-2 justify-center items-center">
               <Image src='/logo.svg' alt="logo" width={32} height={38} /> 
               <h2 className="text-primary-100" >AppName</h2>
            </div>
            <h3>Practice Job Interviews with AI</h3>

        
        <Form {...form}>
    <form onSubmit={form.handleSubmit(onSubmit)} className="w-full space-y-3 mt-4 form">
        {!isSignIn &&(<FormField 
        control = {form.control}
        name="name"
        label=""
        placeholder="Enter your name"
       
        />)}
        <FormField 
        control = {form.control}
        name="email"
        label=""
        placeholder="Enter Email Address"
        type="email"
       
        />
        <FormField 
        control = {form.control}
        name="password"
        label=""
        placeholder="Enter your Password"
       type="password"
        />
        <Button className="btn mt-10  " type="submit">
            {isSignIn ? 'Sign In' : 'Sign Up'}
        </Button>

      
    </form>
  </Form>
  <p className="text-center">{isSignIn? 'No Acount Yet?': 'Already have an account?'}
  <Link href={isSignIn ? '/sign-up' : '/sign-in'} className="font-bold text-user-primary ml-1">{isSignIn? 'Sign Up' : 'Sign In'}</Link>
  </p>
  
  </div>
  </div>
  )
}

export default AuthForm