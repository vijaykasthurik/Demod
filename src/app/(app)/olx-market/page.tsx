import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone } from "lucide-react";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";

const mockListings = [
  {
    name: "Charlie",
    age: "8 weeks",
    breed: "Labrador Puppy",
    gender: "Male",
    price: "$500",
    location: "San Francisco, CA",
    contact: "555-1234",
    image: "https://placehold.co/600x400.png",
    imageHint: "labrador puppy"
  },
  {
    name: "Bella",
    age: "2 years",
    breed: "Beagle",
    gender: "Female",
    price: "Adoption",
    location: "Oakland, CA",
    contact: "555-5678",
    image: "https://placehold.co/600x400.png",
    imageHint: "beagle dog"
  },
    {
    name: "Rocky",
    age: "1 year",
    breed: "German Shepherd",
    gender: "Male",
    price: "$800",
    location: "San Jose, CA",
    contact: "555-8765",
    image: "https://placehold.co/600x400.png",
    imageHint: "german shepherd"
  },
];

export default function OlxMarketPage() {
  return (
    <div className="space-y-6">
       <Tabs defaultValue="browse">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
                <h1 className="text-3xl font-bold font-headline tracking-tight">Dog Market</h1>
                <p className="text-muted-foreground">
                    Find your new best friend or a loving home for a dog.
                </p>
            </div>
            <TabsList>
                <TabsTrigger value="browse">Browse Dogs</TabsTrigger>
                <TabsTrigger value="sell">Post an Ad</TabsTrigger>
            </TabsList>
        </div>
        <TabsContent value="browse">
            <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div>
                            <CardTitle>Available Dogs</CardTitle>
                            <CardDescription>Browse listings from our community.</CardDescription>
                        </div>
                        <div className="flex items-center gap-2">
                            <Input placeholder="Filter by breed..." className="w-full md:w-auto"/>
                            <Input placeholder="Filter by location..." className="w-full md:w-auto"/>
                            <Button>Filter</Button>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                     {mockListings.map((dog) => (
                        <Card key={dog.name} className="overflow-hidden group">
                           <CardHeader className="p-0">
                                <div className="relative h-56 w-full">
                                    <Image src={dog.image} alt={dog.name} layout="fill" objectFit="cover" data-ai-hint={dog.imageHint} className="group-hover:scale-105 transition-transform duration-300" />
                                </div>
                            </CardHeader>
                            <CardContent className="p-4 space-y-2">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <CardTitle className="text-2xl">{dog.name}</CardTitle>
                                        <CardDescription>{dog.breed}</CardDescription>
                                    </div>
                                    <Badge variant={dog.price === 'Adoption' ? 'secondary' : 'default'}>{dog.price}</Badge>
                                </div>
                                <div className="text-sm text-muted-foreground space-y-1">
                                    <p><strong>Age:</strong> {dog.age}</p>
                                    <p><strong>Gender:</strong> {dog.gender}</p>
                                    <p className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {dog.location}</p>
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Button className="w-full"><Phone className="mr-2 h-4 w-4" /> Contact Seller</Button>
                            </CardFooter>
                        </Card>
                     ))}
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="sell">
          <Card>
            <CardHeader>
              <CardTitle>Post Your Dog for Sale or Adoption</CardTitle>
              <CardDescription>
                Fill out the details below to list your dog on the market.
              </CardDescription>
            </CardHeader>
            <CardContent>
                <form className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="dog-name">Dog Name</Label>
                            <Input id="dog-name" placeholder="e.g., Max" />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="dog-age">Age</Label>
                            <Input id="dog-age" placeholder="e.g., 2 years" />
                        </div>
                    </div>
                     <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="dog-breed">Breed</Label>
                            <Input id="dog-breed" placeholder="e.g., German Shepherd" />
                        </div>
                        <div className="space-y-2">
                            <Label>Gender</Label>
                            <RadioGroup defaultValue="male" className="flex items-center gap-4 pt-2">
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="male" id="male" />
                                    <Label htmlFor="male">Male</Label>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <RadioGroupItem value="female" id="female" />
                                    <Label htmlFor="female">Female</Label>
                                </div>
                            </RadioGroup>
                        </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="price">Price</Label>
                            <Input id="price" placeholder="$500 or 'Adoption'" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="location">Location</Label>
                            <Input id="location" placeholder="e.g., San Francisco, CA" />
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="contact-number">Contact Number</Label>
                        <Input id="contact-number" type="tel" placeholder="e.g., 555-123-4567" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea id="description" placeholder="Tell us about the dog..." />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="image-upload">Image Upload</Label>
                        <Input id="image-upload" type="file" />
                    </div>
                    <Button type="submit" className="w-full sm:w-auto">Post Ad</Button>
                </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
