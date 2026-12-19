import Logo from "../components/ui/Logo";
import { RoleToggle } from "../components/auth/RoleToggle";
import { InputField } from "../components/auth/InputField";
import { LicenseUpload } from "../components/auth/LicenseUpload";
import { SubmitButton } from "../components/auth/SubmitButton";
import { SignupLink } from "../components/auth/SignupLink";
import { useLogin } from "../hooks/useLogin";

import React from 'react'

export const Login = ({setToast}) => {    //destructuring
  const {formData, handleChange, handleSubmit, loading} = useLogin(setToast);
// object destructuring 
  return (
     <div className="min-h-screen bg-[#f8fafc] flex flex-col">
         <header className="px-5 py-4 sm:px-8">
        <Logo />
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md bg-white rounded border border-[#e2e8f0] px-5 py-6 sm:px-7">

          <div className="text-center mb-6">
            <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">Welcome back</h1>
            <p className="text-sm text-slate-500 mt-1">Sign in to access your health information.</p>
          </div>

        

          <div className="flex flex-col gap-3">
          <form onSubmit={handleSubmit}>
            <InputField onChange={handleChange} value={formData.identifier} label="Phone/Email" id="identifier" type="text" placeholder="+977 98XXXXXXXX" setToast={setToast} />
            <InputField onChange={handleChange} value={formData.password} label="Password" id="password" type="password" placeholder="••••••••" setToast={setToast} />            

            <div className="mt-2">
              <SubmitButton label="log in" />
            </div>
          </form>
            {/* <InputField label="Full Name" id="fullName" placeholder="John Doe" setToast={setToast} /> */}
          </div>

          <div className="mt-5">
            <SignupLink/>
          </div>
        </div>
      </main>

      <footer className="text-center px-4 pb-6 text-sm text-slate-500">
        © {new Date().getFullYear()} Qure Health — All rights reserved
      </footer>
     </div>
  )
}
