import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { AlertCircle, CheckCircle, Loader2 } from "lucide-react";

export default function ForgotPassword() {
    const emailRef = useRef<HTMLInputElement>(null);
    const { resetPassword } = useAuth();
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        if (!emailRef.current?.value) return;

        try {
            setMessage("");
            setError("");
            setLoading(true);
            await resetPassword(emailRef.current.value);
            setMessage("Check your inbox for further instructions");
        } catch (err: any) {
            console.error(err);
            setError("Failed to reset password. " + err.message);
        }

        setLoading(false);
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4">
            <div className="max-w-md w-full">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-text-primary">Reset Password</h2>
                    <p className="text-text-secondary mt-2">Enter your email to receive reset instructions.</p>
                </div>

                <div className="card">
                    {error && (
                        <div className="bg-danger-50 text-danger p-3 rounded-lg flex items-center gap-2 mb-6 text-sm">
                            <AlertCircle className="w-4 h-4" />
                            {error}
                        </div>
                    )}
                    {message && (
                        <div className="bg-success-50 text-success p-3 rounded-lg flex items-center gap-2 mb-6 text-sm">
                            <CheckCircle className="w-4 h-4" />
                            {message}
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

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn-primary flex justify-center items-center"
                        >
                            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Reset Password"}
                        </button>
                    </form>

                    <div className="mt-6 text-center text-sm text-text-secondary">
                        <Link to="/login" className="text-primary-500 font-bold hover:text-primary-600 transition-colors">Wait, I remember!</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
