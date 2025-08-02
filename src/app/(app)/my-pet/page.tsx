import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PetProfileForm } from "@/components/forms/pet-profile-form";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Heart, Syringe } from "lucide-react";

const mockPets = [
  {
    name: "Buddy",
    age: "3 years, 2 months",
    gender: "Male",
    breed: "Golden Retriever",
    foodPreference: "Likes chicken and rice.",
    isPregnant: false,
    healthNotes: "Allergic to fleas. Regular check-ups are up to date.",
    image: "https://placehold.co/600x400.png",
    imageHint: "golden retriever"
  },
  {
    name: "Lucy",
    age: "5 years",
    gender: "Female",
    breed: "Poodle",
    foodPreference: "Prefers wet food.",
    isPregnant: true,
    healthNotes: "Expecting puppies in 3 weeks. Needs gentle exercise.",
    image: "https://placehold.co/600x400.png",
    imageHint: "poodle dog"
  },
];

export default function MyPetPage() {
  return (
    <div className="space-y-6">
      <Tabs defaultValue="view">
        <div className="flex items-center justify-between">
            <div>
                <h1 className="text-3xl font-bold font-headline tracking-tight">My Pets</h1>
                <p className="text-muted-foreground">
                Manage your pets' profiles and add new ones.
                </p>
            </div>
            <TabsList>
                <TabsTrigger value="view">View Pets</TabsTrigger>
                <TabsTrigger value="add">Add Pet</TabsTrigger>
            </TabsList>
        </div>
        <TabsContent value="view">
          {mockPets.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {mockPets.map((pet) => (
                <Card key={pet.name} className="overflow-hidden">
                  <CardHeader className="p-0">
                    <div className="relative h-56 w-full">
                        <Image src={pet.image} alt={pet.name} layout="fill" objectFit="cover" data-ai-hint={pet.imageHint} />
                    </div>
                  </CardHeader>
                  <CardContent className="p-4 space-y-3">
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle className="text-2xl">{pet.name}</CardTitle>
                            <CardDescription>{pet.breed}</CardDescription>
                        </div>
                        {pet.isPregnant && <Badge variant="destructive" className="flex gap-1 items-center"><Heart className="h-3 w-3" /> Pregnant</Badge>}
                    </div>
                    <div className="text-sm text-muted-foreground space-y-2">
                        <p><strong>Age:</strong> {pet.age}</p>
                        <p><strong>Gender:</strong> {pet.gender}</p>
                        <p><strong>Food:</strong> {pet.foodPreference}</p>
                        <p><strong>Notes:</strong> {pet.healthNotes}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="text-center py-12">
              <CardContent>
                <h3 className="text-lg font-medium">No pets found</h3>
                <p className="text-muted-foreground">Click 'Add Pet' to create a profile for your furry friend.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
        <TabsContent value="add">
          <Card>
            <CardHeader>
              <CardTitle>Add a New Pet</CardTitle>
              <CardDescription>
                Create a profile for your dog. This information will help us tailor our services for you.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <PetProfileForm />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
