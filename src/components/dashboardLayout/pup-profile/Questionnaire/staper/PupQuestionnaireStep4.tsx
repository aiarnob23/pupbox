'use client';

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

// ✅ Schema
const step4Schema = z.object({
  healthConditions: z.string().optional(),
  medications: z.string().optional(),
  supplements: z.string().optional(),
  foodPreference: z.string().optional(),
  grooming: z.string().optional(),
  foodAllergies: z.string().optional(),
});

export type Step4Data = z.infer<typeof step4Schema>;

interface PupQuestionnaireStep4Props {
  onNext: (data: Step4Data) => void;
  onPrevious: () => void;
  defaultValues?: Partial<Step4Data>;
}

export default function PupQuestionnaireStep4({
  onNext,
  onPrevious,
  defaultValues,
}: PupQuestionnaireStep4Props) {
  const form = useForm<Step4Data>({
    resolver: zodResolver(step4Schema),
    defaultValues: {
      healthConditions: "",
      medications: "",
      supplements: "",
      foodPreference: "",
      grooming: "",
      foodAllergies: "",
      ...defaultValues, // ✅ merge in wizard’s existing data
    },
  });

  const onSubmit = (values: Step4Data) => {
    console.log("Step 4 Data:", values);
    onNext(values); // passes step data to wizard
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <h2 className="text-lg font-semibold">Health & Allergies</h2>

        <div className="grid md:grid-cols-2 gap-4">
          {[
            { name: "healthConditions", label: "Does your dog have any health conditions? 🏥" },
            { name: "medications", label: "Does your dog take any medications? 💊" },
            { name: "supplements", label: "Does your dog take any supplements? 🧴" },
            { name: "foodPreference", label: "What type of food does your dog prefer? 🍲" },
            { name: "grooming", label: "How do you groom your dog? ✂️" },
            { name: "foodAllergies", label: "Does your dog have any food allergies or sensitivities? ⚠️" },
          ].map(field => (
            <FormField
              key={field.name}
              control={form.control}
              name={field.name as keyof Step4Data}
              render={({ field: f }) => (
                <FormItem>
                  <FormLabel>{field.label}</FormLabel>
                  <FormControl>
                    <Input placeholder="Type..." {...f} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          ))}
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <Button type="button" variant="outline" onClick={onPrevious}>
            ← Previous
          </Button>
          <Button type="submit">Next →</Button>
        </div>
      </form>
    </Form>
  );
}
