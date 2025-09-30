'use client';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import React, { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { Gift, Percent, Trophy, Star, Calendar, CircleCheckBig, TrendingUp, Package, ShoppingBag, Headphones, Users, Camera, Heart, Settings } from 'lucide-react';
import SvgPremiumPlan from '@/components/ui/icons/PremiumPlan';
import SvgEditPen from '@/components/ui/icons/EditPen';
import SvgPupHead from '@/components/ui/icons/PupHead';

export default function Contents() {
    const [trainingProgress, setTrainingProgress] = useState(0);
   
    useEffect(() => {
        const animationState = { progress: 0 };
        gsap.to(animationState, {
            progress: 87,
            duration: 1.2,
            ease: 'power1.out',
            onUpdate: () => setTrainingProgress(Math.round(animationState.progress)),
        });
    }, []);

    return (
        <div className="space-y-8">
            {/* Original Content Section */}
            <section className="mt-12 grid gap-8 md:grid-cols-3">
                {/* Pup profile */}
                <article className="bg-white rounded-2xl p-5 flex flex-col gap-4">
                    <h3 className="subheading">JoJo Profile</h3>

                    <header className="flex items-center gap-3">
                        <div className='p-2 rounded-full bg-orange-100'>
                            <SvgPupHead />
                        </div>
                        <div>
                            <h2 className="mini-heading">Golden Retriever</h2>
                            <p className="text-subheading">2 years old</p>
                        </div>
                    </header>

                    <section>
                        <div className="flex items-center justify-between">
                            <h4 className="mini-heading">Health Score</h4>
                            <Button className="bg-[#79dea3] rounded-2xl">Excellent</Button>
                        </div>

                        <div className="mt-4">
                            <div className="flex items-center justify-between">
                                <h4 className="mini-heading">Training Progress</h4>
                                <p>{trainingProgress}%</p>
                            </div>
                            <Progress value={trainingProgress} className="mt-1" />
                        </div>
                    </section>

                    <Button
                        className="w-full rounded-2xl text-subheading"
                        variant="outline"
                        size="lg"
                    >
                        <span><SvgEditPen /></span> Update Profile
                    </Button>
                </article>

                {/* Subscription */}
                <article className="bg-white rounded-2xl p-5 flex flex-col items-center gap-4">
                    <h3 className="subheading">Subscription Status</h3>

                    <header className="flex items-center gap-3">
                        <div className='p-2 rounded-full bg-blue-50'>
                            <SvgPremiumPlan />
                        </div>

                        <div>
                            <h2 className="mini-heading">Premium Plan</h2>
                            <p className="text-subheading">Active until Dec 2024</p>
                        </div>
                    </header>

                    <ul className="text-subheading space-y-1">
                        <li className='flex items-center gap-2'><CircleCheckBig className='text-light-success' /> Monthly box delivery</li>
                        <li className='flex items-center gap-2'><CircleCheckBig className='text-light-success' /> AI recommendations</li>
                        <li className='flex items-center gap-2'><CircleCheckBig className='text-light-success' /> Community access</li>
                    </ul>

                    <Button className="rounded-2xl w-full text-subheading" variant={'outline'} size={'lg'} ><TrendingUp /> Upgrade Plan</Button>
                </article>

                {/* Subscription */}
                <article className="bg-white rounded-2xl p-5 flex flex-col  gap-4">
                    <h3 className="subheading">Upcoming Events</h3>

                    <div className='flex flex-col gap-5 my-3'>
                        <div className='flex items-center gap-4 bg-yellow/10 w-full p-3 rounded-2xl'>
                            <div className='p-2 rounded-full bg-orange-100'>
                            <Calendar />
                        </div>
                            <div className=''>
                                <h2 className="mini-heading">Vet Checkup</h2>
                                <p className="text-subheading">Dec 15, 2024</p>
                            </div>
                        </div>
                        <div className='flex items-center gap-4 bg-yellow/10 w-full p-3 rounded-2xl'>
                            <div className='p-2 rounded-full bg-light-success/10'>
                            <Gift className='text-light-success' />
                        </div>
                            <div className=''>
                                <h2 className="mini-heading">Monthly Box</h2>
                                <p className="text-subheading">Dec 20, 2024</p>
                            </div>
                        </div>

                    </div>
                    <Button className="rounded-2xl w-full text-subheading" variant={'outline'} size={'lg'} ><Calendar /> View Calendar</Button>
                </article>
            </section>

            {/* New Rewards Section */}
            <section className="grid gap-8 lg:grid-cols-2">
                {/* Pup Points Balance */}
                <article className="bg-white rounded-2xl p-6">
                    <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">Pup Points Balance</h3>
                        <p className="text-sm text-gray-600">Earn points with every purchase and activity</p>
                    </div>

                    <div className="text-center mb-6">
                        <div className="flex items-center justify-center gap-2 mb-2">
                            <Trophy className="w-6 h-6 text-primary" />
                            <span className="text-3xl font-bold text-primary">2,450</span>
                        </div>
                        <p className="text-sm text-gray-600">Available Points</p>
                    </div>

                    <div className="mb-6">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-medium text-gray-700">Progress to next reward</span>
                            <span className="text-sm text-gray-600">550 points to go</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <div className="bg-primary h-2 rounded-full" style={{ width: '82%' }}></div>
                        </div>
                        <div className="flex justify-between text-xs text-gray-500 mt-1">
                            <span>2450</span>
                            <span>3000</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-center">
                        <div className="bg-gray-50 rounded-lg p-3">
                            <div className="text-lg font-semibold text-primary">+125</div>
                            <div className="text-xs text-gray-600">This week</div>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-3">
                            <div className="text-lg font-semibold text-green-500">+340</div>
                            <div className="text-xs text-gray-600">This month</div>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-3">
                            <div className="text-lg font-semibold text-blue-300">12</div>
                            <div className="text-xs text-gray-600">Rank</div>
                        </div>
                    </div>
                </article>

                {/* Available Rewards */}
                <article className="bg-white rounded-2xl p-6">
                    <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">Available Rewards</h3>
                        <p className="text-sm text-gray-600">Redeem your points for exclusive benefits</p>
                    </div>

                    <div className="space-y-4 mb-6">
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-3">
                                <div className='bg-orange-100 p-2 rounded-full'><Gift className="w-5 h-5 text-primary" /></div>

                                <div>
                                    <div className="font-medium text-gray-900">Free Shipping</div>
                                    <div className="text-sm text-gray-600">500 points</div>
                                </div>
                            </div>
                            <Button size="sm" className="rounded-lg bg-primary hover:bg-primary/90">
                                Redeem
                            </Button>
                        </div>

                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-3">
                                <div className='bg-orange-100 p-2 rounded-full'>
                                    <Percent className="text-primary" />
                                </div>
                                <div>
                                    <div className="font-medium text-gray-900">15% Off Next Box</div>
                                    <div className="text-sm text-gray-600">800 points</div>
                                </div>
                            </div>
                            <Button size="sm" className="rounded-lg bg-primary hover:bg-primary/90">
                                Redeem
                            </Button>
                        </div>

                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-3">
                                <div className='bg-orange-100 p-2 rounded-full'>
                                    <Trophy className="w-5 h-5 text-primary" />
                                </div>

                                <div>
                                    <div className="font-medium text-gray-900">Premium Toy</div>
                                    <div className="text-sm text-gray-600">1200 points</div>
                                </div>
                            </div>
                            <Button size="sm" className="rounded-lg bg-primary hover:bg-primary/90">
                                Redeem
                            </Button>
                        </div>
                    </div>

                    <Button variant="outline" className="w-full rounded-lg">
                        <Star className="w-4 h-4 mr-2" />
                        View All Rewards
                    </Button>
                </article>
            </section>

            {/* Holiday Special Section */}
            <section className="bg-primary flex h-full text-white p-8 gap-4 rounded-2xl  relative overflow-hidden">
               <div className='flex flex-1 flex-col'>
                 <div className="">
                    <div className='flex items-center gap-3'>
                        <Gift className="w-6 h-6" />
                        <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full">
                            December Special
                        </span>
                    </div>
                </div>

                <div className="gap-8 items-center mt-8">
                    <div className=''>
                        <div className="flex items-center gap-2 mb-4">
                            <Gift className="w-6 h-6" />
                            <h3 className="text-xl font-bold">Holiday Surprise for Bruno!</h3>
                        </div>

                        <p className="text-white/90 mb-6 ">
                            This month Bruno gets a special holiday toy bundle and festive treats - perfect for celebrating the season together!
                        </p>

                        <div className="flex flex-wrap gap-4 mb-6 text-sm">
                            <div className="flex items-center gap-2">
                                <Calendar className="w-4 h-4" />
                                <span>Available until Dec 31</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Star className="w-4 h-4" />
                                <span>Premium members only</span>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3">
                            <Button
                                className="bg-white text-primary hover:bg-white/90 rounded-lg"
                                size="lg"
                            >
                                <Gift className="w-4 h-4 mr-2" />
                                Claim Gift Now
                            </Button>
                            <Button
                                className="bg-white text-primary hover:bg-white/90 rounded-lg"
                                size="lg"
                            >
                                View Details
                            </Button>
                        </div>
                    </div>
                </div>
               </div>

                <div className="hidden lg:flex-1  my-auto lg:block lg:w-full">
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center">
                        <Gift className="w-16 h-16 mx-auto mb-4 text-white/80" />
                        <div className="text-lg font-semibold mb-2">Holiday Gift Bundle</div>
                        <div className="text-white/80 text-sm">Premium toys & treats</div>
                    </div>
                </div>



            </section>

            {/* Quick Actions & Community Section */}
            <section className="grid gap-8 lg:grid-cols-2">
                {/* Quick Actions */}
                <article className="bg-white rounded-2xl p-6">
                    <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">Quick Actions</h3>
                        <p className="text-sm text-gray-600">Jump to your most-used features</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {/* Build-a-Box - Featured */}
                        <div className=" bg-primary flex flex-col gap-2 justify-center items-center text-white rounded-xl p-4 cursor-pointer hover:bg-primary/90 transition-colors">
                                    <Package />
                                <div className='flex items-center justify-center flex-col'>
                                    <h4 className="font-semibold">Build-a-Box</h4>
                                    <p className="text-sm text-white/80">Customize Bruno&apos;s next box</p>
                                </div>
                        </div>

                        {/* Shop */}
                        <div className="bg-gray-50 rounded-xl p-4 cursor-pointer hover:bg-gray-100 transition-colors">
                            <div className="text-center flex flex-col gap-2 justify-center items-center">
                                    <ShoppingBag />
                                <h4 className="font-medium text-gray-900">Shop</h4>
                                <p className="text-xs text-gray-600 mt-1">Browse products & treats</p>
                            </div>
                        </div>

                        {/* Calendar */}
                        <div className="bg-gray-50 rounded-xl p-4 cursor-pointer hover:bg-gray-100 transition-colors">
                            <div className="text-center flex flex-col gap-2 justify-center items-center">
                                    <Calendar/>
                                <h4 className="font-medium text-gray-900">Calendar</h4>
                                <p className="text-xs text-gray-600 mt-1">Track events & deliveries</p>
                            </div>
                        </div>

                        {/* Support */}
                        <div className="bg-gray-50 rounded-xl p-4 cursor-pointer hover:bg-gray-100 transition-colors">
                            <div className="text-center flex flex-col gap-2 justify-center items-center">
                                    <Headphones />
                                <h4 className="font-medium text-gray-900">Support</h4>
                                <p className="text-xs text-gray-600 mt-1">Get help & assistance</p>
                            </div>
                        </div>
                    </div>
                </article>

                {/* Community & Challenges */}
                <article className="bg-white rounded-2xl p-6">
                    <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">Community & Challenges</h3>
                        <p className="text-sm text-gray-600">Premium member exclusive features</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                        {/* Community */}
                        <div className="bg-blue-50 rounded-xl p-4 cursor-pointer hover:bg-blue-100 transition-colors">
                            <div className="text-center flex flex-col gap-2 justify-center items-center">
                                    <Users />
                                <h4 className="font-medium text-gray-900">Community</h4>
                                <p className="text-xs text-gray-600 mt-1">Connect with pup parents</p>
                            </div>
                        </div>

                        {/* Photo Contest */}
                        <div className="bg-blue-50 rounded-xl p-4 cursor-pointer hover:bg-blue-100 transition-colors">
                            <div className="text-center flex flex-col gap-2 justify-center items-center">
                                    <Camera />
                                <h4 className="font-medium text-gray-900">Photo Contest</h4>
                                <p className="text-xs text-gray-600 mt-1">Share Bruno&apos;s best moments</p>
                            </div>
                        </div>
                    </div>

                    {/* December Challenge */}
                    <div className="runded-xl mb-4">
                        <div className="flex items-start gap-3 border border-primary/10 rounded-2xl p-4">

                            <div className="flex-1">
                                <h4 className="font-semibold  mb-1 flex gap-2 items-center"><Heart /> December Challenge</h4>
                                <p className="text-sm text-gray-600 mb-3">
                                    Share your pup&apos;s best holiday moment for a chance to win a premium gift box!
                                </p>
                                <Button className="w-full bg-primary hover:bg-primary/90 rounded-lg" size="sm">
                                    Join Challenge
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Manage Preferences */}
                    <Button variant="outline" className="w-full rounded-lg">
                        <Settings />
                        Manage Preferences
                    </Button>
                </article>
            </section>
        </div>
    );
}