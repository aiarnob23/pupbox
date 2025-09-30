'use client';

import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form, FormField, FormItem, FormControl, FormMessage } from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';

const Step3Schema = z.object({
  activities: z
    .array(z.enum(['playing', 'tug', 'cuddle', 'chewing']))
    .min(1, { message: 'Please select at least one option' }),
});

export type Step3Data = z.infer<typeof Step3Schema>;

interface BoxStep3Props {
  defaultValues?: Partial<Step3Data>;
  onNext: (data: Step3Data) => void;
  onPrev?: () => void;
}

export default function BoxStep3({ defaultValues, onNext, onPrev }: BoxStep3Props) {
  const form = useForm<Step3Data>({
    resolver: zodResolver(Step3Schema),
    defaultValues: {
      activities: defaultValues?.activities || [],
    },
  });

  const onSubmit = (values: Step3Data) => {
    console.log('✅ Step2 Data:', values);
    onNext(values);
  };


  const options: { value: Step3Data['activities'][number]; label: string; emoji: string }[] = [
  { value: 'playing', label: 'Playing', emoji: '🎾' },
  { value: 'tug', label: 'Tug of War', emoji: '🔗' },
  { value: 'cuddle', label: 'Cuddle', emoji: '😊' },
  { value: 'chewing', label: 'Chewing', emoji: '🦴' },
];

  return (
    <Card className="p-6 w-full">
      {/* Title */}
      <h2 className="text-xl font-semibold mb-1">What does your pup love to do?</h2>
      <p className="text-sm text-muted-foreground mb-6">
        Select all that apply – we’ll find the perfect toys!
      </p>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="activities"
            render={() => (
              <FormItem className="flex items-center justify-center">
                <div className="grid grid-cols-2 gap-4 w-2xl items-center justify-center">
                  {options.map(opt => (
                    <FormField
                      key={opt.value}
                      control={form.control}
                      name="activities"
                      render={({ field }) => (
                        <FormItem
                          key={opt.value}
                          className="flex flex-col items-center justify-center border rounded-lg p-6 cursor-pointer hover:bg-muted transition"
                        >
                          <div className="text-3xl mb-2">{opt.emoji}</div>
                          <p className="font-medium">{opt.label}</p>
                          <FormControl>
                            <Checkbox
                              className="rounded-full"
                              checked={field?.value?.includes(opt.value)}
                              onCheckedChange={checked => {
                                if (checked) {
                                  field.onChange([...field.value, opt.value]);
                                } else {
                                  field.onChange(
                                    field.value.filter((v: string) => v !== opt.value)
                                  );
                                }
                              }}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                  ))}
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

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
