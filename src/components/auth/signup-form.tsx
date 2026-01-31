'use client'
import { registerUser } from "@/lib/actions/auth"
import { useFormStatus } from "react-dom"
import { useState } from "react"
import Link from 'next/link'

function SubmitButton() {
    const { pending } = useFormStatus()
    return (
        <button type="submit" disabled={pending} className="w-full bg-indigo-600 text-white p-2 rounded hover:bg-indigo-700 disabled:opacity-50 transition-colors">
            {pending ? 'Creating Account...' : 'Sign Up'}
        </button>
    )
}

export function SignUpForm() {
    const [message, setMessage] = useState<string>('')
    const [isError, setIsError] = useState(false)

    async function clientAction(formData: FormData) {
        const result = await registerUser(formData)
        if (result?.error) {
            setMessage(result.error)
            setIsError(true)
        } else if (result?.success) {
            setMessage(result.success)
            setIsError(false)
        }
    }

    return (
        <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
            <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Create Account</h2>
            <form action={clientAction} className="space-y-4">
                {message && (
                    <div className={`p-3 rounded text-sm ${isError ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'}`}>
                        {message}
                    </div>
                )}
                <div>
                    <label className="block text-sm font-medium text-gray-700">Full Name</label>
                    <input name="name" type="text" required placeholder="John Doe" className="w-full mt-1 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Email Address</label>
                    <input name="email" type="email" required placeholder="you@example.com" className="w-full mt-1 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Password</label>
                    <input name="password" type="password" required minLength={6} placeholder="••••••" className="w-full mt-1 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
                </div>
                <SubmitButton />
            </form>
            <p className="mt-4 text-center text-sm text-gray-600">
                Already have an account? <Link href="/login" className="text-indigo-600 hover:underline font-medium">Log in</Link>
            </p>
        </div>
    )
}
