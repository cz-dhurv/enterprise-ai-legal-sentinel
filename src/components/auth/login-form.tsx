'use client'
import { authenticate } from "@/lib/actions/auth"
import { useFormStatus } from "react-dom"
import { useFormState } from "react-dom"
import Link from 'next/link'

function SubmitButton() {
    const { pending } = useFormStatus()
    return (
        <button type="submit" disabled={pending} className="w-full bg-indigo-600 text-white p-2 rounded hover:bg-indigo-700 disabled:opacity-50 transition-colors">
            {pending ? 'Logging in...' : 'Log In'}
        </button>
    )
}

export function LoginForm() {
    // @ts-ignore - useFormState types can be tricky
    const [errorMessage, dispatch] = useFormState(authenticate, undefined)

    return (
        <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
            <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Welcome Back</h2>
            <form action={dispatch} className="space-y-4">
                {errorMessage && (
                    <div className="p-3 rounded text-sm bg-red-50 text-red-700 border border-red-200">
                        {errorMessage}
                    </div>
                )}
                <div>
                    <label className="block text-sm font-medium text-gray-700">Email Address</label>
                    <input name="email" type="email" required placeholder="you@example.com" className="w-full mt-1 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Password</label>
                    <input name="password" type="password" required placeholder="••••••" className="w-full mt-1 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
                </div>
                <SubmitButton />
            </form>
            <p className="mt-4 text-center text-sm text-gray-600">
                Don't have an account? <Link href="/signup" className="text-indigo-600 hover:underline font-medium">Sign up</Link>
            </p>
        </div>
    )
}
