import { useState } from "react"
import {
    Eye,
    EyeOff,
    Mail,
    Lock,
    Loader2,
    ArrowRight,
    Phi,
    Phone,
} from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

import { Link, useNavigate } from "react-router-dom";
import apiServices from "../api/api";


const Signup = () => {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});

    const [
        signupForm, setSignupForm] = useState({
            name: "",
            email: "",
            password: "",
            phoneNumber: "",
            role: "user"
        })


    const validateForm = () => {
        const newErrors = {};


        if (!signupForm.name.trim()) {
            newErrors.name = "Name is required";
        } else if (signupForm.name.trim().length < 3) {
            newErrors.name = "Name must contain at least 3 characters";
        }


        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!signupForm.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!emailRegex.test(signupForm.email.trim())) {
            newErrors.email = "Enter a valid email address";
        }
        // Phone validation
        const phoneRegex = /^[6-9]\d{9}$/;

        if (!signupForm.phoneNumber.trim()) {
            newErrors.phoneNumber = "Phone number is required";
        } else if (!phoneRegex.test(signupForm.phoneNumber.trim())) {
            newErrors.phoneNumber = "Enter a valid 10-digit Indian mobile number";
        }


        // if (!signupForm.password) {
        //     newErrors.password = "Password is required";
        // } else if (signupForm.password.length < 8) {
        //     newErrors.password = "Password must contain at least 8 characters";
        // } else if (!/[A-Z]/.test(signupForm.password)) {
        //     newErrors.password = "Include at least one uppercase letter";
        // } else if (!/[a-z]/.test(signupForm.password)) {
        //     newErrors.password = "Include at least one lowercase letter";
        // } else if (!/[0-9]/.test(signupForm.password)) {
        //     newErrors.password = "Include at least one number";
        // }


        // if (!["admin", "user"].includes(signupForm.role)) {
        //     newErrors.role = "Please select a valid role";
        // }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };



    const signupUser = async (payload) => {
        const response = await apiServices.signupUser(payload);
        return response.data;
    };

    const signupMutation = useMutation({
        mutationFn: signupUser,
        onSuccess: (response) => {
            console.log("Signup successful", response);
            toast.success("Signup successful!");
            setSignupForm({
                name: "",
                email: "",
                password: "",
                phoneNumber: "",
                role: "user"
            });

            setErrors({});


            setShowPassword(false);
        },

        onError: (error) => {
            const message =
                error.response?.data?.message ||
                error.message || "Something went wrong";
            toast.error(message);
        },
    });

    const handleSignup = (e) => {
        e.preventDefault();
        if (!validateForm()) {
            return;
        }
        signupMutation.mutate({
            ...signupForm,
            name: signupForm.name.trim(),
            email: signupForm.email.trim().toLowerCase(),
            phoneNumber: signupForm.phoneNumber.trim()
        });

    };

    const handleChnage = (e) => {
        const { name, value } = e.target;
        setSignupForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };
    return (
        <>
            <div className=" flex items-center justify-center bg-slate-50  relative">
                <div className="w-full max-w-xl bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-200/50 p-6 sm:p-8 space-y-6">
                    <div className="text-center space-y-2">

                        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">

                            MINI CRM USER CREATION
                        </h1>

                    </div>
                    <form
                        onSubmit={handleSignup}
                        className="space-y-4">

                        <div>
                            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                                Name
                            </label>
                            <div className="relative">
                                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                                    <Mail className="w-4 h-4" />
                                </span>
                                <input
                                    type="name"
                                    name="name"
                                    value={signupForm.name}
                                    placeholder="name@example.com"
                                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                                    onChange={handleChnage}
                                    disabled={loading}
                                    autoComplete="name"
                                />
                            </div>
                            {errors.name && (
                                <p className="text-xs text-red-500 mt-1">
                                    {errors.name}
                                </p>
                            )}
                        </div>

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
                                    value={signupForm.email}
                                    placeholder="name@example.com"
                                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                                    onChange={handleChnage}
                                    disabled={loading}
                                    autoComplete="email"
                                />
                            </div>
                            {errors.email && (
                                <p className="text-xs text-red-500 mt-1">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                                Phone Number
                            </label>
                            <div className="relative">
                                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                                    <Phone className="w-4 h-4" />
                                </span>
                                <input
                                    type="text"
                                    name="phoneNumber"
                                    value={signupForm.phoneNumber}
                                    placeholder="+91 7092136152"
                                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                                    onChange={handleChnage}
                                    disabled={loading}
                                    autoComplete="phoneNumber"
                                />
                            </div>
                            {errors.phoneNumber && (
                                <p className="text-xs text-red-500 mt-1">
                                    {errors.phoneNumber}
                                </p>
                            )}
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
                                    value={signupForm.password}
                                    placeholder="Enter your password"
                                    className="w-full pl-10 pr-11 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                                    onChange={handleChnage}
                                    disabled={loading}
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

                            {errors.password && (
                                <p className="text-xs text-red-500 mt-1">
                                    {errors.password}
                                </p>
                            )}
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                                Select Role
                            </label>

                            <select
                                name="role"
                                value={signupForm.role}
                                onChange={handleChnage}
                                disabled={loading}
                                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition"
                            >
                                <option value="user">user</option>
                                <option value="admin">admin</option>
                            </select>
                            {errors.role && (
                                <p className="text-xs text-red-500 mt-1">
                                    {errors.role}
                                </p>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full mt-2 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.99] text-white font-semibold text-sm shadow-md shadow-blue-500/20 transition flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                    <span>Create...</span>
                                </>
                            ) : (
                                <>
                                    <span>Create User</span>
                                    <ArrowRight className="w-4 h-4" />
                                </>
                            )}
                        </button>
                    </form>



                </div>
            </div>
        </>
    )
}

export default Signup