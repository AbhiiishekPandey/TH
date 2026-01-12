import React, { useRef, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { AlertCircle, Check, Loader2, X } from "lucide-react";

export default function Signup() {
    const nameRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const passwordConfirmRef = useRef<HTMLInputElement>(null);
    const { signup } = useAuth();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // Password validation state
    const [password, setPassword] = useState("");
    const [validations, setValidations] = useState({
        length: false,
        uppercase: false,
        number: false,
        special: false
    });

    useEffect(() => {
        setValidations({
            length: password.length >= 8,
            uppercase: /[A-Z]/.test(password),
            number: /[0-9]/.test(password),
            special: /[!@#$%^&*(),.?":{}|<>]/.test(password)
        });
    }, [password]);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        if (passwordRef.current?.value !== passwordConfirmRef.current?.value) {
            return setError("Passwords do not match");
        }

        if (!validations.length || !validations.uppercase || !validations.number || !validations.special) {
            return setError("Please ensure your password meets all requirements.");
        }

        try {
            setError("");
            setLoading(true);
            // Updated to pass nameRef.current.value
            await signup(nameRef.current!.value, emailRef.current!.value, passwordRef.current!.value);
            navigate("/");
        } catch (err: any) {
            console.error(err);
            setError("Failed to create an account. " + err.message);
        }

        setLoading(false);
    }

    const ValidationItem = ({ valid, text }: { valid: boolean, text: string }) => (
        <div className={`flex items-center gap-2 text-xs ${valid ? 'text-success' : 'text-text-secondary'}`}>
            {valid ? <Check className="w-3 h-3" /> : <div className="w-3 h-3 rounded-full border border-gray-300" />}
            {text}
        </div>
    );

    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4 py-8">
            <div className="max-w-md w-full">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-text-primary">Create Account</h2>
                    <p className="text-text-secondary mt-2">Join us to manage your garments professionally.</p>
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
                            <label className="block text-sm font-medium text-text-secondary mb-2">Full Name</label>
                            <input
                                type="text"
                                ref={nameRef}
                                required
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                                placeholder="John Doe"
                            />
                        </div>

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
                            <label className="block text-sm font-medium text-text-secondary mb-2">Password</label>
                            <input
                                type="password"
                                ref={passwordRef}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                                placeholder="Create a strong password"
                            />
                            <div className="mt-3 grid grid-cols-2 gap-2">
                                <ValidationItem valid={validations.length} text="Min. 8 characters" />
                                <ValidationItem valid={validations.uppercase} text="One uppercase letter" />
                                <ValidationItem valid={validations.number} text="One number" />
                                <ValidationItem valid={validations.special} text="One special char (!@#$)" />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-text-secondary mb-2">Confirm Password</label>
                            <input
                                type="password"
                                ref={passwordConfirmRef}
                                required
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                                placeholder="Confirm your password"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full btn-primary flex justify-center items-center"
                        >
                            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Sign Up"}
                        </button>
                    </form>

                    <div className="mt-6 text-center text-sm text-text-secondary">
                        Already have an account? <Link to="/login" className="text-primary-500 font-bold hover:text-primary-600 transition-colors">Sign In</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
