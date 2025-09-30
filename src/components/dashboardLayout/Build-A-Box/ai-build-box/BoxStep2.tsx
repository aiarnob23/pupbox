'use client';

import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form, FormField, FormItem, FormControl, FormMessage } from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card } from '@/components/ui/card';

const Step1Schema = z.object({
  size: z.enum(['small', 'medium', 'large'], {
    message: "Please select your pup's size",
  }),
});

export type Step1Data = z.infer<typeof Step1Schema>;

interface BoxStep1Props {
  defaultValues?: Partial<Step1Data>;
  onNext: (data: Step1Data) => void;
  onPrev?: () => void;
}

export default function BoxStep2({ defaultValues, onNext, onPrev }: BoxStep1Props) {
  const form = useForm<Step1Data>({
    resolver: zodResolver(Step1Schema),
    defaultValues: {
      size: defaultValues?.size || undefined,
    },
  });

  const onSubmit = (values: Step1Data) => {
    console.log('✅ Step1 Data:', values);
    onNext(values);
  };

  return (
    <Card className="p-6 w-full">
      {/* Title */}
      <h2 className="text-xl font-semibold mb-1">How does your pup chew?</h2>
      <p className="text-sm text-muted-foreground mb-6">
        We&apos;ll match toys to your dog&apos;s chewing style
      </p>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          {/* Radio Options */}
          <FormField
            control={form.control}
            name="size"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    value={field.value}
                    className="space-y-3"
                  >
                    <label className="flex items-center justify-between border rounded-lg p-3 cursor-pointer">
                      <div>
                        <p className="font-medium">Soft Chewer</p>
                        <p className="text-sm text-muted-foreground">Gentle with toys</p>
                      </div>
                      <RadioGroupItem value="small" />
                    </label>

                    <label className="flex items-center justify-between border rounded-lg p-3 cursor-pointer">
                      <div>
                        <p className="font-medium">Moderate chewer</p>
                        <p className="text-sm text-muted-foreground">Occasional destruction</p>
                      </div>
                      <RadioGroupItem value="medium" />
                    </label>

                    <label className="flex items-center justify-between border rounded-lg p-3 cursor-pointer">
                      <div>
                        <p className="font-medium">Aggressive chewer</p>
                        <p className="text-sm text-muted-foreground">Destroys everything</p>
                      </div>
                      <RadioGroupItem value="large" />
                    </label>
                  </RadioGroup>
                </FormControl>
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
