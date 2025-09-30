'use client';

import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form, FormField, FormItem, FormControl, FormMessage } from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';

const Step4Schema = z.object({
    allergies: z.enum(['no', 'yes']).optional(),
    allergyDetails: z.string().optional(),
    specialNeeds: z.enum(['none', 'yes']).optional(),
    specialNeedsDetails: z.string().optional(),
});

export type Step4Data = z.infer<typeof Step4Schema>;

interface BoxStep4Props {
    defaultValues?: Partial<Step4Data>;
    onNext: (data: Step4Data) => void;
    onPrev?: () => void;
}

export default function BoxStep4({ defaultValues, onNext, onPrev }: BoxStep4Props) {
    const form = useForm<Step4Data>({
        resolver: zodResolver(Step4Schema),
        defaultValues: {
            allergies: defaultValues?.allergies || 'no',
            allergyDetails: defaultValues?.allergyDetails || '',
            specialNeeds: defaultValues?.specialNeeds || 'none',
            specialNeedsDetails: defaultValues?.specialNeedsDetails || '',
        },
    });

    const onSubmit = (values: Step4Data) => {
        console.log('✅ Step3 Data:', values);
        onNext(values);
    };

    return (
        <Card className="p-6 w-full">
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    {/* Allergies Section */}
                    <div>
                        <h2 className="text-lg font-semibold">
                            Any allergies we should know about?
                        </h2>
                        <p className="text-sm text-muted-foreground mb-4">
                            We’ll make sure to avoid any problematic ingredients
                        </p>

                        <FormField
                            control={form.control}
                            name="allergies"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <RadioGroup
                                            onValueChange={field.onChange}
                                            value={field.value}
                                            className="space-y-3"
                                        >
                                            <label className="flex items-center gap-3 cursor-pointer">
                                                <RadioGroupItem value="no" />
                                                <span>No</span>
                                            </label>
                                            <label className="flex items-center gap-3 cursor-pointer">
                                                <RadioGroupItem value="yes" />
                                                <span>Yes, my pup has allergies</span>
                                            </label>
                                        </RadioGroup>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="allergyDetails"
                            render={({ field }) => (
                                <FormItem className="mt-3">
                                    <FormControl>
                                        <Textarea
                                            placeholder="e.g. chicken, beef, or grain"
                                            {...field}
                                        />
                                    </FormControl>
                                </FormItem>
                            )}
                        />
                    </div>

                    {/* Special Needs Section */}
                    <div>
                        <h2 className="text-lg font-semibold">Any special needs or preferences?</h2>
                        <p className="text-sm text-muted-foreground mb-4">
                            Training treats, senior dog needs, puppy-specific items, etc.
                        </p>

                        <FormField
                            control={form.control}
                            name="specialNeeds"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <RadioGroup
                                            onValueChange={field.onChange}
                                            value={field.value}
                                            className="space-y-3"
                                        >
                                            {/* <label className="flex items-center gap-3 cursor-pointer">
                        <RadioGroupItem value="none" />
                        <span>None</span>
                      </label> */}
                                            <label className="flex items-center gap-3 cursor-pointer">
                                                <RadioGroupItem value="yes" />
                                                <span>Tell us more (optional)</span>
                                            </label>
                                        </RadioGroup>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="specialNeedsDetails"
                            render={({ field }) => (
                                <FormItem className="mt-3">
                                    <label>Please describe the allergies:</label>

                                    <FormControl>
                                        <Textarea
                                            placeholder="e.g. training treats for a new puppy, dental chews for senior dog, calming toys for anxiety"
                                            {...field}
                                        />
                                    </FormControl>
                                </FormItem>
                            )}
                        />
                    </div>

                    {/* Navigation */}
                    <div className="flex justify-between">
                        {onPrev && (
                            <Button type="button" variant="outline" onClick={onPrev}>
                                ← Back
                            </Button>
                        )}
                        <Button type="submit" className="ml-auto">
                            Next →
                        </Button>
                    </div>
                </form>
            </Form>
        </Card>
    );
}
