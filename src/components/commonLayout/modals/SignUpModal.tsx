"use client";
import { Checkbox } from "@/components/ui/checkbox"
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff } from "lucide-react";
import SvgGoogle from "@/components/ui/icons/Google";
import { ScrollArea } from "@/components/ui/scroll-area";

const formSchema = z.object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    email: z.string().email("Invalid email address"),
    address: z.string().min(1, "Address is required"),
    zipCode: z.string().min(1, "Zip code is required"),
    phoneNumber: z.string().min(1, "Phone number is required"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirmPassword: z.string().min(6, "Please confirm your password"),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
});

type FormData = z.infer<typeof formSchema>;

interface SignUpModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSwitchToLogin: () => void;
}

export function SignUpModal({ open, onOpenChange, onSwitchToLogin }: SignUpModalProps) {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<FormData>({
        resolver: zodResolver(formSchema),
    });

    const onSubmit = (data: FormData) => {
        console.log("Sign Up data:", data);
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-4xl mt-20  z-[100] max-h-[90vh] overflow-hidden">
                <DialogHeader>
                    <h1 className="heading text-center">Sign Up</h1>
                </DialogHeader>

                <ScrollArea  className="max-h-[calc(80vh-120px)] pr-4">
                    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 py-4">
                        {/* First Name Field */}
                        <div className="grid gap-2">
                            <Label className="text-subheading" htmlFor="firstName">First Name</Label>
                            <Input
                                className="border-x-0 border-t-0 !focus:ring-0 !focus:ring-offset-0 !focus:border-0 !rounded-none px-0 !focus:outline-0"
                                id="firstName"
                                placeholder="Mark Norman"
                                type="text" 
                                {...register("firstName")} 
                            />
                            {errors.firstName && (
                                <p className="text-sm text-red-500">{errors.firstName.message}</p>
                            )}
                        </div>

                        {/* Last Name Field */}
                        <div className="grid gap-2">
                            <Label className="text-subheading" htmlFor="lastName">Last Name</Label>
                            <Input
                                className="border-x-0 border-t-0 !focus:ring-0 !focus:ring-offset-0 !focus:border-0 !rounded-none px-0 !focus:outline-0"
                                id="lastName"
                                placeholder="Mark Norman"
                                type="text" 
                                {...register("lastName")} 
                            />
                            {errors.lastName && (
                                <p className="text-sm text-red-500">{errors.lastName.message}</p>
                            )}
                        </div>

                        {/* Email Field */}
                        <div className="grid gap-2">
                            <Label className="text-subheading" htmlFor="email">Email</Label>
                            <Input
                                className="border-x-0 border-t-0 !focus:ring-0 !focus:ring-offset-0 !focus:border-0 !rounded-none px-0 !focus:outline-0"
                                id="email"
                                placeholder="Enter your email"
                                type="email" {...register("email")} />
                            {errors.email && (
                                <p className="text-sm text-red-500">{errors.email.message}</p>
                            )}
                        </div>

                        {/* Address Field */}
                        <div className="grid gap-2">
                            <Label className="text-subheading" htmlFor="address">Address</Label>
                            <Input
                                className="border-x-0 border-t-0 !focus:ring-0 !focus:ring-offset-0 !focus:border-0 !rounded-none px-0 !focus:outline-0"
                                id="address"
                                placeholder="Address"
                                type="text" 
                                {...register("address")} 
                            />
                            {errors.address && (
                                <p className="text-sm text-red-500">{errors.address.message}</p>
                            )}
                        </div>

                        {/* Zip Code Field */}
                        <div className="grid gap-2">
                            <Label className="text-subheading" htmlFor="zipCode">Zip Code</Label>
                            <Input
                                className="border-x-0 border-t-0 !focus:ring-0 !focus:ring-offset-0 !focus:border-0 !rounded-none px-0 !focus:outline-0"
                                id="zipCode"
                                placeholder="9999"
                                type="text" 
                                {...register("zipCode")} 
                            />
                            {errors.zipCode && (
                                <p className="text-sm text-red-500">{errors.zipCode.message}</p>
                            )}
                        </div>

                        {/* Phone Number Field */}
                        <div className="grid gap-2">
                            <Label className="text-subheading" htmlFor="phoneNumber">Phone Number</Label>
                            <Input
                                className="border-x-0 border-t-0 !focus:ring-0 !focus:ring-offset-0 !focus:border-0 !rounded-none px-0 !focus:outline-0"
                                id="phoneNumber"
                                placeholder="+880"
                                type="tel" 
                                {...register("phoneNumber")} 
                            />
                            {errors.phoneNumber && (
                                <p className="text-sm text-red-500">{errors.phoneNumber.message}</p>
                            )}
                        </div>

                        {/* Password Field */}
                        <div className="grid gap-2 relative">
                            <Label className="text-subheading" htmlFor="password">Password</Label>
                            <Input
                                className="border-x-0 border-t-0 rounded-none px-0"
                                placeholder="Enter your password"
                                id="password"
                                type={showPassword ? "text" : "password"}
                                {...register("password")}
                            />
                            <button
                                type="button"
                                className="absolute right-3 top-7.5 text-gray-500 hover:text-gray-700"
                                onClick={() => setShowPassword((prev) => !prev)}
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                            {errors.password && (
                                <p className="text-sm text-red-500">{errors.password.message}</p>
                            )}
                        </div>

                        {/* Confirm Password Field */}
                        <div className="grid gap-2 relative">
                            <Label className="text-subheading" htmlFor="confirmPassword">Confirm Password</Label>
                            <Input
                                className="border-x-0 border-t-0 rounded-none px-0"
                                placeholder="Enter your password"
                                id="confirmPassword"
                                type={showConfirmPassword ? "text" : "password"}
                                {...register("confirmPassword")}
                            />
                            <button
                                type="button"
                                className="absolute right-3 top-7.5 text-gray-500 hover:text-gray-700"
                                onClick={() => setShowConfirmPassword((prev) => !prev)}
                            >
                                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                            {errors.confirmPassword && (
                                <p className="text-sm text-red-500">{errors.confirmPassword.message}</p>
                            )}
                        </div>

                        <div className="flex  justify-between mt-4">
                            <div className="flex items-start gap-3">
                                <Checkbox id="terms-2" defaultChecked />
                                <div className="grid gap-2">
                                    <Label className="text-subheading" htmlFor="terms-1">Keep me Sign Up</Label>
                                </div>
                            </div>
                            <button
                                type="button"
                                className="text-primary hover:underline"
                            >
                                Forgot Password?
                            </button>
                        </div>
                        
                        {/* Actions */}
                        <DialogFooter className="mt-4 flex mx-auto ">
                            <Button type="submit" className="px-18">
                                Sign Up
                            </Button>
                        </DialogFooter>

                        <div className="flex items-center mt-3 justify-between gap-3">
                            <div className="border flex-1"/>
                            <p className="text-subheading">Or Sign up with</p>
                            <div className="border flex-1"/>
                        </div>
                        
                        <div className=" flex justify-center">
                            <div className=" p-2 rounded-full shadow-2xl shadow-gray-100 ">
                                <SvgGoogle className=""/>
                            </div>
                        </div>
                        
                        <div className="flex w-full justify-center">
                            <p className="text-subheading">
                                Already have an account? 
                                <button 
                                    type="button"
                                    onClick={onSwitchToLogin}
                                    className="text-primary ml-2 hover:underline"
                                >
                                    Login
                                </button>
                            </p> 
                        </div>
                    </form>
                </ScrollArea>
            </DialogContent>
        </Dialog>
    );
}