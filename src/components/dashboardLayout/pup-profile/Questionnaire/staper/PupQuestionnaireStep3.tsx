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
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';

// ✅ Schema
const personalitySchema = z.object({
    likes: z.array(z.string()).optional(),
    toys: z.array(z.string()).optional(),
    activities: z.array(z.string()).optional(),
    energyLevel: z.number().min(0).max(100),
    socialBehavior: z.array(z.string()).optional(),
});

type PersonalityFormValues = z.infer<typeof personalitySchema>;

export default function PupQuestionnaireStep3({
    onNext,
    onPrev,
    defaultValues,
}: {
    onNext: (data: PersonalityFormValues) => void;
    onPrev: () => void;
    defaultValues?: Partial<PersonalityFormValues>;
}) {
    const form = useForm<PersonalityFormValues>({
        resolver: zodResolver(personalitySchema),
        defaultValues: {
            likes: [],
            toys: [],
            activities: [],
            energyLevel: 50,
            socialBehavior: [],
            ...defaultValues, // ✅ merge defaults from wizard
        },
    });

    const onSubmit = (values: PersonalityFormValues) => {
        console.log('Step 3 Data:', values);
        onNext(values);
    };

    const likeOptions = ['Fetch lover', 'Chewer', 'Cuddler', 'Explorer', 'Tug-of-war fan'];

    const toyOptions = [
        'Soft & cuddly',
        'Tough & durable',
        'Squeaky & noisy',
        'Rope & tug toys',
        'Brain games & puzzles',
        'Anything that moves',
        'Not picky!',
    ];

    const activityOptions = [
        'Learning new tricks',
        'Running & hiking',
        'Swimming & water play',
        'Playing with friends',
        'Exploring & sniffing',
        'Car rides & adventures',
    ];

    const behaviorOptions = ['Friendly', 'Shy', 'Aggressive', 'Curious', 'Protective', 'Playful'];

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <h2 className="text-lg font-semibold">Personality & Play Style</h2>

                {/* Likes */}
                <FormField
                    control={form.control}
                    name="likes"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>What describes your pup best? 🐶</FormLabel>
                            <div className="grid md:grid-cols-3 gap-3 mt-2">
                                {likeOptions.map(item => (
                                    <FormItem
                                        key={item}
                                        className="flex items-center space-x-2 border rounded-md px-3 py-2"
                                    >
                                        <FormControl>
                                            <Checkbox
                                                checked={field.value?.includes(item)}
                                                onCheckedChange={checked => {
                                                    const newValue = checked
                                                        ? [...(field.value || []), item]
                                                        : field.value?.filter(val => val !== item);
                                                    field.onChange(newValue);
                                                }}
                                            />
                                        </FormControl>
                                        <FormLabel className="text-sm font-normal">
                                            {item}
                                        </FormLabel>
                                    </FormItem>
                                ))}
                            </div>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* Toys */}
                <FormField
                    control={form.control}
                    name="toys"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>What toys does your pup love? 🎾</FormLabel>
                            <div className="grid md:grid-cols-3 gap-3 mt-2">
                                {toyOptions.map(item => (
                                    <FormItem
                                        key={item}
                                        className="flex items-center space-x-2 border rounded-md px-3 py-2"
                                    >
                                        <FormControl>
                                            <Checkbox
                                                checked={field.value?.includes(item)}
                                                onCheckedChange={checked => {
                                                    const newValue = checked
                                                        ? [...(field.value || []), item]
                                                        : field.value?.filter(val => val !== item);
                                                    field.onChange(newValue);
                                                }}
                                            />
                                        </FormControl>
                                        <FormLabel className="text-sm font-normal">
                                            {item}
                                        </FormLabel>
                                    </FormItem>
                                ))}
                            </div>
                        </FormItem>
                    )}
                />

                {/* Activities */}
                <FormField
                    control={form.control}
                    name="activities"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>What activities does your pup enjoy? 🐾</FormLabel>
                            <div className="grid md:grid-cols-3 gap-3 mt-2">
                                {activityOptions.map(item => (
                                    <FormItem
                                        key={item}
                                        className="flex items-center space-x-2 border rounded-md px-3 py-2"
                                    >
                                        <FormControl>
                                            <Checkbox
                                                checked={field.value?.includes(item)}
                                                onCheckedChange={checked => {
                                                    const newValue = checked
                                                        ? [...(field.value || []), item]
                                                        : field.value?.filter(val => val !== item);
                                                    field.onChange(newValue);
                                                }}
                                            />
                                        </FormControl>
                                        <FormLabel className="text-sm font-normal">
                                            {item}
                                        </FormLabel>
                                    </FormItem>
                                ))}
                            </div>
                        </FormItem>
                    )}
                />

                {/* Energy Level */}
                <FormField
                    control={form.control}
                    name="energyLevel"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>What energy level does your pup have? ⚡</FormLabel>
                            <Slider
                                defaultValue={[field.value || 50]}
                                max={100}
                                step={10}
                                onValueChange={val => field.onChange(val[0])}
                            />
                            <p
                                className={cn(
                                    'mt-2 text-sm font-medium',
                                    field.value < 30
                                        ? 'text-green-500'
                                        : field.value < 70
                                        ? 'text-yellow-500'
                                        : 'text-red-500'
                                )}
                            >
                                {field.value < 30
                                    ? 'Low Energy'
                                    : field.value < 70
                                    ? 'Medium Energy'
                                    : 'High Energy'}
                            </p>
                        </FormItem>
                    )}
                />

                {/* Social Behavior */}
                <FormField
                    control={form.control}
                    name="socialBehavior"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Social Behavior 🐾</FormLabel>
                            <div className="grid md:grid-cols-3 gap-3 mt-2">
                                {behaviorOptions.map(item => (
                                    <FormItem
                                        key={item}
                                        className="flex items-center justify-center border rounded-md px-3 py-2"
                                    >
                                        <FormControl>
                                            <Checkbox
                                                checked={field.value?.includes(item)}
                                                onCheckedChange={checked => {
                                                    const newValue = checked
                                                        ? [...(field.value || []), item]
                                                        : field.value?.filter(val => val !== item);
                                                    field.onChange(newValue);
                                                }}
                                            />
                                        </FormControl>
                                        <FormLabel className="text-sm font-normal">
                                            {item}
                                        </FormLabel>
                                    </FormItem>
                                ))}
                            </div>
                        </FormItem>
                    )}
                />

                {/* Navigation */}
                <div className="flex justify-between">
                    <Button type="button" variant="outline" onClick={onPrev}>
                        ← Previous
                    </Button>
                    <Button type="submit">Next →</Button>
                </div>
            </form>
        </Form>
    );
}
