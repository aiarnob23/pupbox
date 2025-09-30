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

const formSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 8 characters"),
});

type FormData = z.infer<typeof formSchema>;

interface LoginModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSwitchToSignUp: () => void;
}

export function LoginModal({ open, onOpenChange, onSwitchToSignUp }: LoginModalProps) {
    const [showPassword, setShowPassword] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<FormData>({
        resolver: zodResolver(formSchema),
    });

    const onSubmit = (data: FormData) => {
        console.log("Login data:", data);
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-2xl z-[100]">
                <DialogHeader>
                    <h1 className="heading text-center">Login</h1>
                </DialogHeader>

                <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 py-4">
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

                    <div className="flex  justify-between mt-4">
                        <div className="flex items-start gap-3">
                            <Checkbox id="terms-2" defaultChecked />
                            <div className="grid gap-2">
                                <Label className="text-subheading" htmlFor="terms-1">Keep me logged in</Label>
                            </div>
                        </div>
                        <a href="#" className="text-sm text-primary hover:underline">Forgot Password?</a>
                    </div>

                    {/* Actions */}
                    <DialogFooter className="mt-4 flex mx-auto ">
                        <Button type="submit" className="px-18">
                            Login
                        </Button>
                    </DialogFooter>
                </form>

                <div className="flex items-center mt-3 justify-between gap-3">
                    <div className="border flex-1"/>
                    <p className="text-subheading">Or Login up with</p>
                    <div className="border flex-1"/>
                </div>
                <div className=" flex justify-center">
                    <div className=" p-2 rounded-full shadow-2xl shadow-gray-100 ">
                    <SvgGoogle className=""/>
                </div>
                </div>
                <div className="flex w-full justify-center">
                    <p className="text-subheading">
                        Don&apos;t have an account? 
                        <button 
                            type="button"
                            onClick={onSwitchToSignUp}
                            className="text-primary ml-2 hover:underline"
                        >
                            Sign Up
                        </button>
                    </p> 
                </div>
            </DialogContent>
        </Dialog>
    );
}