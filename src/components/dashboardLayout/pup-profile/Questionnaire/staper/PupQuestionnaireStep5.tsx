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
import { Button } from "@/components/ui/button";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { cn } from "@/lib/utils";

const dietSchema = z.object({
  foodPreference: z.enum(["dry", "wet", "raw", "homemade"]),
  grooming: z.string().min(1, "Select grooming option"),
    foodType: z.string().min(1, "Select food type"),
     portionSize: z.string().min(1, "Select portion size"),
});


export type DietFormValues = z.infer<typeof dietSchema>;

interface PupQuestionnaireStep5Props {
  onNext: (data: DietFormValues) => void;
  onPrev: () => void;
  defaultValues?: Partial<DietFormValues>; // ✅ allow default values

}

export default function PupQuestionnaireStep5({
  onNext,
  onPrev,
  defaultValues,
}: PupQuestionnaireStep5Props) {
  const form = useForm<DietFormValues>({
    resolver: zodResolver(dietSchema),
    defaultValues: {
      foodPreference: "dry",
      grooming: "",
      foodType:"dry",
      ...defaultValues, 
    },
  });

  const onSubmit = (values: DietFormValues) => {
    console.log("Step 5 Data:", values);
    onNext(values);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <h2 className="text-lg font-semibold">Diet & Food</h2>

        {/* Food Preferences */}
        <FormField
          control={form.control}
          name="foodPreference"
          render={({ field }) => (
            <FormItem>
              <FormLabel>What type of food does your dog prefer? 🦴</FormLabel>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { value: "dry", label: "Dry Kibble" },
                  { value: "wet", label: "Wet Food" },
                  { value: "raw", label: "Raw Diet" },
                  { value: "homemade", label: "Homemade" },
                ].map((option) => (
                  <Button
                    key={option.value}
                    type="button"
                    variant="outline"
                    className={cn(
                      "w-full",
                      field.value === option.value && "bg-primary text-white"
                    )}
                    onClick={() => field.onChange(option.value)}
                  >
                    {option.label}
                  </Button>
                ))}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Grooming */}
        <FormField
          control={form.control}
          name="grooming"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormLabel>How do you groom your dog? ✂️</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl className="w-full">
                  <SelectTrigger>
                    <SelectValue placeholder="Select grooming style" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="professional">Professional Groomer</SelectItem>
                  <SelectItem value="at-home">At Home Grooming</SelectItem>
                  <SelectItem value="minimal">Minimal Grooming</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Grooming Info Box */}
        <div className="p-4 border rounded-md bg-muted text-sm">
          <p>📌 <strong>How do you groom?</strong></p>
          <ul className="list-disc list-inside mt-2 space-y-1">
            <li>Feed your dog at consistent times each day</li>
            <li>Always provide fresh water alongside meals</li>
            <li>Adjust portions based on your dog’s activity level and weight</li>
            <li>Consult your vet for specific dietary requirements</li>
          </ul>
        </div>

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
