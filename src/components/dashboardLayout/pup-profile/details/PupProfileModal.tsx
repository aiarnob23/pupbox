"use client";

import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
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
import { useState } from "react";
import { UploadCloud, X } from "lucide-react";
import Image from "next/image";

// ✅ Zod Schema
const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  breed: z.string().min(1, "Breed is required"),
  age: z.string().min(1, "Age is required"),
  gender: z.string().min(1, "Gender is required"),
  weight: z.string().min(1, "Weight is required"),
  birthday: z.string().min(1, "Birthday is required"),
  image: z
    .any()
    .refine((file) => !file || file instanceof File, "Must be a file")
    .refine(
      (file) =>
        !file ||
        (["image/jpeg", "image/png"].includes(file.type) &&
          file.size <= 5 * 1024 * 1024),
      "Only JPG/PNG under 5MB allowed"
    )
    .optional(),
});

type FormValues = z.infer<typeof formSchema>;

interface PupProfile {
  name: string;
  breed: string;
  age: string;
  gender: string;
  weight: string;
  birthday: string;
  // Add other fields if needed
}

export default function PupProfileModal({ pup }: { pup: PupProfile }) {
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: pup.name,
      breed: pup.breed,
      age: pup.age,
      gender: pup.gender,
      weight: pup.weight,
      birthday: pup.birthday,
      image: undefined,
    },
  });

  const onSubmit = (values: FormValues) => {
    console.log("🐶 Updated Pup Profile:", values);
    setOpen(false);
  };

  // Handle File Upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      form.setValue("image", file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const removeImage = () => {
    form.setValue("image", undefined);
    setPreview(null);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Edit Profile</Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Pup Profile</DialogTitle>
          <p className="text-sm text-muted-foreground">Basic Information</p>
        </DialogHeader>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-6 mt-4"
          >
            {/* Grid Form */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Pup&apos;s Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="breed"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Breed</FormLabel>
                    <FormControl>
                      <Input placeholder="Breed" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="age"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Age</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. 2 years" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="gender"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Gender</FormLabel>
                    <FormControl>
                      <Input placeholder="Male / Female" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="weight"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Weight</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. 25 lbs" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="birthday"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Birthday</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* File Upload */}
            <FormField
              control={form.control}
              name="image"
              render={() => (
                <FormItem>
                  <FormLabel>Upload Certificate Documents</FormLabel>
                  <div className="border-2 border-dashed rounded-md p-6 text-center relative">
                    {preview ? (
                      <div className="relative inline-block">
                        <Image
                          src={preview}
                          alt="Preview"
                          width={120}
                          height={120}
                          className="rounded-md object-cover mx-auto"
                        />
                        <button
                          type="button"
                          onClick={removeImage}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <UploadCloud className="mx-auto mb-2 h-8 w-8 text-muted-foreground" />
                        <p className="text-sm text-muted-foreground">
                          Drag and drop files here, or click to select
                        </p>

                        {/* Hidden input */}
                        <input
                          id="fileInput"
                          type="file"
                          accept="image/png, image/jpeg"
                          className="hidden"
                          onChange={handleFileChange}
                        />

                        {/* Correct button trigger */}
                        <label htmlFor="fileInput">
                          <span className="inline-flex items-center justify-center px-4 py-2 bg-primary text-white rounded-md cursor-pointer hover:bg-primary/90 my-3">
                            Upload img
                          </span>
                        </label>

                        <p className="text-xs text-muted-foreground mt-1">
                          JPG, PNG, 5MB
                        </p>
                      </>
                    )}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Actions */}
            <div className="flex justify-end gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit">Save</Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
