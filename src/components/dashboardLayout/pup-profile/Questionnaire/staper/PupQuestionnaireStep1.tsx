'use client';

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
    Form,
    FormField,
    FormItem,
    FormLabel,
    FormControl,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
} from '@/components/ui/select';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';
import * as React from 'react';

// ✅ Zod Schema
const Step1Schema = z.object({
    pupName: z.string().min(1, "Pup's name is required"),
    breed: z.string().min(1, 'Breed is required'),
    birthDate: z.date().refine(val => val instanceof Date && !isNaN(val.getTime()), {
        message: 'Birth date is required',
    }),
    age: z.number().min(1, 'Age is required'),
    gender: z.enum(['Male', 'Female', 'Not specified']),
});

export type Step1Data = z.infer<typeof Step1Schema>;

interface PupQuestionnaireStep1Props {
    defaultValues?: Partial<Step1Data>;
    onNext: (data: Step1Data) => void;
    onPrevious?: () => void;
}


export default function PupQuestionnaireStep1({
    defaultValues,
    onNext,
    onPrevious,
}: PupQuestionnaireStep1Props) {
    const form = useForm<Step1Data>({
        resolver: zodResolver(Step1Schema),
        defaultValues: {
            pupName: '',
            breed: '',
            birthDate: undefined,
            age: 0,
            gender: 'Not specified',
            ...defaultValues,
        },
    });

    const onSubmit = (values: Step1Data) => {
        console.log('✅ Step1 Data:', values);
        onNext(values);
    };

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 w-full mt-5">
                {/* Pup Name */}
                <FormField
                    control={form.control}
                    name="pupName"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>What’s your dog’s name? 🐶</FormLabel>
                            <FormControl>
                                <Input placeholder="Enter your pup's name" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* Breed */}
                <FormField
                    control={form.control}
                    name="breed"
                    render={({ field }) => (
                        <FormItem className="w-full">
                            <FormLabel>What breed is your dog? 🔍</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    {/* ✅ Full width select */}
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Select breed" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="golden">Golden Retriever</SelectItem>
                                    <SelectItem value="labrador">Labrador</SelectItem>
                                    <SelectItem value="bulldog">Bulldog</SelectItem>
                                    <SelectItem value="beagle">Beagle</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* Birth Date */}
                <FormField
                    control={form.control}
                    name="birthDate"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>When was your dog born? 📅</FormLabel>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <FormControl>
                                        <Button variant="outline" className="w-full justify-start">
                                            <CalendarIcon className="mr-2 h-4 w-4" />
                                            {field.value
                                                ? format(field.value, 'PPP')
                                                : 'Pick a date'}
                                        </Button>
                                    </FormControl>
                                </PopoverTrigger>
                                <PopoverContent>
                                    <Calendar
                                        mode="single"
                                        selected={field.value}
                                        onSelect={field.onChange}
                                    />
                                </PopoverContent>
                            </Popover>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* Age */}
                <FormField
                    control={form.control}
                    name="age"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>How old is your pup? 🐾</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g. 2 years" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* Gender */}
                <FormField
                    control={form.control}
                    name="gender"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Gender ♂️♀️</FormLabel>
                            <div className="grid grid-cols-3 gap-2">
                                {['Male', 'Female', 'Not specified'].map(option => (
                                    <Button
                                        key={option}
                                        type="button"
                                        variant={field.value === option ? 'default' : 'outline'}
                                        onClick={() => field.onChange(option)}
                                    >
                                        {option}
                                    </Button>
                                ))}
                            </div>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* Navigation */}
                <div className="flex justify-between">
                    {onPrevious && (
                        <Button type="button" variant="outline" onClick={onPrevious}>
                            ← Previous
                        </Button>
                    )}
                    <Button type="submit" className="ml-auto">
                        Next →
                    </Button>
                </div>
            </form>
        </Form>
    );
}
