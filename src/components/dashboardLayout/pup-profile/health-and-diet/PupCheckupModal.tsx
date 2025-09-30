"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

// ✅ Vaccination schema
const vaccinationSchema = z.object({
  vaccineName: z.string().min(1, "Select a vaccine"),
  expiryDate: z.date(),
  status: z.string().min(1, "Select status"),
});

// ✅ Medication schema
const medicationSchema = z.object({
  medicationName: z.string().min(1, "Enter medication"),
  dosage: z.string().min(1, "Enter dosage"),
  requirement: z.string().min(1, "Select requirement"),
  startDate: z.date(),
  endDate: z.date().optional(),
});

export default function PupCheckupModal() {
  const [open, setOpen] = React.useState(false);

  // Vaccination form
  const vaccinationForm = useForm({
    resolver: zodResolver(vaccinationSchema),
    defaultValues: { vaccineName: "", expiryDate: new Date(), status: "" },
  });

  // Medication form
  const medicationForm = useForm({
    resolver: zodResolver(medicationSchema),
    defaultValues: {
      medicationName: "",
      dosage: "",
      requirement: "",
      startDate: new Date(),
      endDate: undefined,
    },
  });

  const handleVaccinationSubmit = (
    values: z.infer<typeof vaccinationSchema>
  ) => {
    console.log("✅ Vaccination Saved:", values);
    setOpen(false);
  };

  const handleMedicationSubmit = (values: z.infer<typeof medicationSchema>) => {
    console.log("✅ Medication Saved:", values);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-success text-background">
          <CalendarIcon className="mr-2 h-4 w-4" /> Schedule Checkup
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle></DialogTitle>
        </DialogHeader>

        {/* Tabs for Vaccination + Medications */}
        <Tabs defaultValue="vaccination">
          <TabsList className="grid grid-cols-2 mb-4">
            <TabsTrigger value="vaccination">Vaccination</TabsTrigger>
            <TabsTrigger value="medication">Medications</TabsTrigger>
          </TabsList>

          {/* Vaccination Tab */}
          <TabsContent value="vaccination">
            <Form {...vaccinationForm}>
              <form
                onSubmit={vaccinationForm.handleSubmit(handleVaccinationSubmit)}
                className="space-y-4 "
              >
                {/* Vaccine Name */}
                  <FormField
                    control={vaccinationForm.control}
                    name="vaccineName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Vaccine Name</FormLabel>
                        <Select onValueChange={field.onChange}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select vaccine" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="DHPP">DHPP (Distemper, Hepatitis, Parvovirus, Parainfluenza)</SelectItem>
                            <SelectItem value="Rabies">
                              Rabies
                            </SelectItem>
                            <SelectItem value="Bordetella">Bordetella</SelectItem>
                            <SelectItem value="Leptospirosis">Leptospirosis</SelectItem>
                            <SelectItem value="Canine-Influenza">Canine Influenza</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Expiry Date */}
                  <FormField
                    control={vaccinationForm.control}
                    name="expiryDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Expiry Date</FormLabel>
                        <Popover>
                          <PopoverTrigger asChild>
                            <FormControl>
                              <Button
                                variant="outline"
                                className="w-full justify-start"
                              >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {field.value
                                  ? format(field.value, "PPP")
                                  : "Pick a date"}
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

                  {/* Status */}
                  <FormField
                    control={vaccinationForm.control}
                    name="status"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Status</FormLabel>
                        <Select onValueChange={field.onChange}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="current">Current</SelectItem>
                            <SelectItem value="due soon">Due Soon</SelectItem>
                            <SelectItem value="overdue">Overdue</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Save Notes</Button>
                </div>
              </form>
            </Form>
          </TabsContent>

          {/* Medication Tab */}
          <TabsContent value="medication">
            <Form {...medicationForm}>
              <form
                onSubmit={medicationForm.handleSubmit(handleMedicationSubmit)}
                className="space-y-4"
              >
                {/* Medication Name */}
                <FormField
                  control={medicationForm.control}
                  name="medicationName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Medication Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Medication" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Dosage */}
                <FormField
                  control={medicationForm.control}
                  name="dosage"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Dosage</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. 2 pills daily" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Requirement */}
                <FormField
                  control={medicationForm.control}
                  name="requirement"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Medicine Name</FormLabel>
                      <Select onValueChange={field.onChange}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Medicine Name" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Carprofen">Carprofen</SelectItem>
                          <SelectItem value="Ampoule">Ampoule</SelectItem>
                          <SelectItem value="Tramadol">Tramadol</SelectItem>
                          <SelectItem value="Heartcare">Heartcare</SelectItem>
                          <SelectItem value="NexGard">NexGard</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Start Date */}
                <FormField
                  control={medicationForm.control}
                  name="startDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Start Date</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant="outline"
                              className="w-full justify-start"
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {field.value
                                ? format(field.value, "PPP")
                                : "Pick a date"}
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

                {/* End Date */}
                <FormField
                  control={medicationForm.control}
                  name="endDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>End Date (Optional)</FormLabel>
                      <Popover>
                        <PopoverTrigger asChild>
                          <FormControl>
                            <Button
                              variant="outline"
                              className="w-full justify-start"
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {field.value
                                ? format(field.value, "PPP")
                                : "Pick a date"}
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

                <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Save Notes</Button>
                </div>
              </form>
            </Form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
