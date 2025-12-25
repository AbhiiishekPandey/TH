import React, { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { AlertCircle, Loader2 } from "lucide-react";

export default function Login() {
    const emailRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const { login } = useAuth();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        if (!emailRef.current?.value || !passwordRef.current?.value) {
            return setError("Please fill in all fields");
        }

        try {
            setError("");
            setLoading(true);
            await login(emailRef.current.value, passwordRef.current.value);
            navigate("/");
        } catch (err: any) {
            console.error(err);
            setError("Failed to log in. Please check your credentials.");
        }

        setLoading(false);
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4">
            <div className="max-w-md w-full">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-text-primary">Welcome Back!</h2>
                    <p className="text-text-secondary mt-2">Please sign in to access your dashboard.</p>
                </div>

                <div className="card">
                    {error && (
                        <div className="bg-danger-50 text-danger p-3 rounded-lg flex items-center gap-2 mb-6 text-sm">
                            <AlertCircle className="w-4 h-4" />
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-text-secondary mb-2">Email Address</label>
                            <input
                                type="email"
                                ref={emailRef}
                                required
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                                placeholder="name@example.com"
                            />
                        </div>

                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <label className="block text-sm font-medium text-text-secondary">Password</label>
                                <Link to="/forgot-password" className="text-sm text-primary-500 font-medium hover:text-primary-600 transition-colors">Forgot Password?</Link>
                            </div>
                            <input
                                type="password"
                                ref={passwordRef}
                                required
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                                placeholder="Enter your password"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn-primary flex justify-center items-center"
                        >
                            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Sign In"}
                        </button>
                    </form>

                    <div className="mt-6 text-center text-sm text-text-secondary">
                        Don't have an account? <Link to="/signup" className="text-primary-500 font-bold hover:text-primary-600 transition-colors">Sign Up</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
