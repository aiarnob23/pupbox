'use client';

import { useState } from 'react';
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
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';

// ✅ Schema
const healthSchema = z.object({
    allergies: z.array(z.string()).optional(),
    otherAllergy: z.string().optional(),
    medicalHistory: z.string().optional(),
});

type HealthFormValues = z.infer<typeof healthSchema>;

// ✅ Props updated to include defaultValues
export default function PupQuestionnaireStep2({
    onNext,
    onPrev,
    defaultValues,
}: {
    onNext: (data: HealthFormValues) => void;
    onPrev: () => void;
    defaultValues?: Partial<HealthFormValues>;
}) {
    const form = useForm<HealthFormValues>({
        resolver: zodResolver(healthSchema),
        defaultValues: {
            allergies: [],
            otherAllergy: '',
            medicalHistory: '',
            ...defaultValues, // ✅ merge in props
        },
    });

    const [customAllergies, setCustomAllergies] = useState<string[]>(
        defaultValues?.allergies ?? []
    );

    const allergiesList = ['Chicken', 'Beef', 'Dairy', 'Grain', 'Fish', 'Soy'];

    const addOtherAllergy = (allergy: string) => {
        if (allergy && !customAllergies.includes(allergy)) {
            setCustomAllergies([...customAllergies, allergy]);
            form.setValue('allergies', [...(form.getValues('allergies') || []), allergy]);
            form.resetField('otherAllergy');
        }
    };

    const onSubmit = (values: HealthFormValues) => {
        console.log('Step 2 Data:', values);
        onNext(values);
    };

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <h2 className="text-lg font-semibold">Health & Allergies</h2>

                {/* Allergies checkboxes */}
                <FormField
                    control={form.control}
                    name="allergies"
                    render={() => (
                        <FormItem>
                            <FormLabel>Does your dog have any allergies? 🐕</FormLabel>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
                                {allergiesList.map(item => (
                                    <FormField
                                        key={item}
                                        control={form.control}
                                        name="allergies"
                                        render={({ field }) => {
                                            return (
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
                                                                    : field.value?.filter(
                                                                          val => val !== item
                                                                      );
                                                                field.onChange(newValue);
                                                            }}
                                                        />
                                                    </FormControl>
                                                    <FormLabel className="text-sm font-normal">
                                                        {item}
                                                    </FormLabel>
                                                </FormItem>
                                            );
                                        }}
                                    />
                                ))}

                                {/* Custom added allergies */}
                                {customAllergies.map(item => (
                                    <div
                                        key={item}
                                        className="flex items-center space-x-2 border rounded-md px-3 py-2 text-sm"
                                    >
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </FormItem>
                    )}
                />

                {/* Add other allergy */}
                <div className="flex gap-2">
                    <FormField
                        control={form.control}
                        name="otherAllergy"
                        render={({ field }) => (
                            <FormItem className="flex-1">
                                <FormControl>
                                    <Input placeholder="Other allergy" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button
                        type="button"
                        onClick={() => addOtherAllergy(form.getValues('otherAllergy') || '')}
                    >
                        Add
                    </Button>
                </div>

                {/* Medical History */}
                <FormField
                    control={form.control}
                    name="medicalHistory"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Any Medical history we should know about? 🏥</FormLabel>
                            <FormControl>
                                <Textarea
                                    placeholder="Tell us about surgeries, ongoing treatments, or health concerns..."
                                    className="resize-none"
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* Navigation buttons */}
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
