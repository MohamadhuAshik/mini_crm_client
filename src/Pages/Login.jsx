import { useState } from "react"
import {
    Eye,
    EyeOff,
    Mail,
    Lock,
    Loader2,
    ArrowRight,
} from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import { Link, useNavigate } from "react-router-dom";
import apiServices from "../api/api";
import {useAuth} from "../context/AuthContext";


const Login = () => {
    const {login} = useAuth()
    const navigate = useNavigate()
    
    const [showPassword, setShowPassword] = useState(false);

    const [
        loginForm, setLoginForm] = useState({
            email: "",
            password: ""
        })

   

   

    const loginMutation = useMutation({
        mutationFn: login,
        onSuccess: (response) => {
            console.log("Login successful", response);
            toast.success("Login successful!");
            navigate("/dashboard");
        },

        onError: (error) => {
            const message =
                error.response?.data?.message ||
                error.message || "Something went wrong";
            toast.error(message);
        },
    });

    const handleLogin = (e) => {
        e.preventDefault();
        loginMutation.mutate(loginForm);
    };

    const handleChnage = (e) => {
        const { name, value } = e.target;
        setLoginForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };
    return (
        <>
            <div className="min-h-screen bg-slate-50 flex flex-col justify-center items-center p-4 relative">
                <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-200/50 p-6 sm:p-8 space-y-6">
                    <div className="text-center space-y-2">

                        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">

                            MINI CRM
                        </h1>

                    </div>
                    <form
                        onSubmit={handleLogin}
                        className="space-y-4">

                        <div>
                            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                                Email Address
                            </label>
                            <div className="relative">
                                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                                    <Mail className="w-4 h-4" />
                                </span>
                                <input
                                    type="email"
                                    name="email"
                                    value={loginForm.email}
                                    placeholder="name@example.com"
                                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                                    onChange={handleChnage}
                                    disabled={loginMutation.isPending}
                                    autoComplete="email"
                                />
                            </div>
                        </div>


                        <div>
                            <div className="flex items-center justify-between mb-1.5">
                                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                                    Password
                                </label>

                            </div>
                            <div className="relative">
                                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                                    <Lock className="w-4 h-4" />
                                </span>


                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={loginForm.password}
                                    placeholder="Enter your password"
                                    className="w-full pl-10 pr-11 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                                    onChange={handleChnage}
                                    disabled={loginMutation.isPending}
                                    autoComplete="current-password"
                                />


                                <button
                                    type="button"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none p-1 rounded-md transition"
                                    title={showPassword ? "Hide password" : "Show password"}
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword ? (
                                        <EyeOff className="w-4 h-4 text-slate-500" />
                                    ) : (
                                        <Eye className="w-4 h-4 text-slate-500" />
                                    )}
                                </button>
                            </div>
                            <div className="flex justify-end items-center mt-1">

                                <Link
                                    to="/forgot-password"
                                    className="text-xs  text-blue-600 hover:text-blue-700 hover:underline font-medium cursor-pointer transition"
                                >
                                    Forgot password?
                                </Link>
                            </div>
                        </div>


                        <button
                            type="submit"
                            disabled={loginMutation.isPending}
                            className="w-full mt-2 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white font-semibold text-sm shadow-md shadow-blue-500/20 transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {loginMutation.isPending ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    <span>Signing in...</span>
                                </>
                            ) : (
                                <>
                                    <span>Sign In</span>
                                    <ArrowRight className="w-4 h-4" />
                                </>
                            )}
                        </button>
                    </form>


                    <div className="pt-2 border-t border-slate-100 text-center">
                        <p className="text-xs text-slate-500">
                            Don't have an account?{" "}
                            <Link
                                to="/signup"
                                className="text-blue-600 hover:text-blue-700 font-bold hover:underline"
                            >
                                Sign Up
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Login