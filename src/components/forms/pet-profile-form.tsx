
"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"
import { toast } from "@/hooks/use-toast"

const petProfileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  ageYears: z.coerce.number().min(0, "Years must be a positive number."),
  ageMonths: z.coerce.number().min(0).max(11, "Months must be between 0 and 11."),
  gender: z.enum(["Male", "Female"]),
  breed: z.string().min(2, "Breed must be at least 2 characters."),
  foodPreference: z.string().optional(),
  isPregnant: z.boolean().default(false),
  healthNotes: z.string().optional(),
  image: z.any().optional(),
})

type PetProfileFormValues = z.infer<typeof petProfileSchema>

export function PetProfileForm() {
  const form = useForm<PetProfileFormValues>({
    resolver: zodResolver(petProfileSchema),
    defaultValues: {
      name: "",
      ageYears: 0,
      ageMonths: 0,
      gender: "Male",
      breed: "",
      foodPreference: "",
      isPregnant: false,
      healthNotes: "",
    },
  })

  function onSubmit(data: PetProfileFormValues) {
    toast({
      title: "Profile Submitted!",
      description: "You've successfully created a profile for " + data.name,
    })
    console.log(data)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid md:grid-cols-2 gap-8">
            <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Pet Name</FormLabel>
                <FormControl>
                    <Input placeholder="e.g., Buddy" {...field} />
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
                <FormLabel>Breed / Type</FormLabel>
                <FormControl>
                    <Input placeholder="e.g., Golden Retriever" {...field} />
                </FormControl>
                <FormMessage />
                </FormItem>
            )}
            />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
            <div className="grid grid-cols-2 gap-4">
                 <FormField
                    control={form.control}
                    name="ageYears"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Age (Years)</FormLabel>
                        <FormControl>
                            <Input type="number" placeholder="3" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="ageMonths"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Age (Months)</FormLabel>
                        <FormControl>
                            <Input type="number" placeholder="6" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
            <FormField
              control={form.control}
              name="gender"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>Gender</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      className="flex space-x-4 pt-2"
                    >
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="Male" />
                        </FormControl>
                        <FormLabel className="font-normal">Male</FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl>
                          <RadioGroupItem value="Female" />
                        </FormControl>
                        <FormLabel className="font-normal">Female</FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
        </div>

        <FormField
          control={form.control}
          name="foodPreference"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Food Preference</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Chicken and rice" {...field} />
              </FormControl>
              <FormDescription>Diet is automatically managed by law – no restrictions.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="healthNotes"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Health Notes</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Any allergies, medications, or health conditions?"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <div className="grid md:grid-cols-2 gap-8 items-center">
            <FormField
            control={form.control}
            name="isPregnant"
            render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                <div className="space-y-0.5">
                    <FormLabel>Is Pregnant?</FormLabel>
                    <FormDescription>
                        Enable this if the dog is currently pregnant.
                    </FormDescription>
                </div>
                <FormControl>
                    <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    />
                </FormControl>
                </FormItem>
            )}
            />
            <FormField
                control={form.control}
                name="image"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Profile Image</FormLabel>
                    <FormControl>
                        <Input type="file" {...form.register("image")} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
            />
        </div>
        
        <Button type="submit">Save Profile</Button>
      </form>
    </Form>
  )
}
