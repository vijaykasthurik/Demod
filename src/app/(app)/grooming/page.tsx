import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Stethoscope, Scissors, ShowerHead, CalendarIcon } from "lucide-react"
import Image from "next/image"

const services = [
  {
    name: "Thduppu Oosi (Deworming)",
    description: "Essential deworming treatment to protect your dog from internal parasites.",
    price: "$50",
    icon: Stethoscope,
    image: "https://placehold.co/600x400.png",
    imageHint: "veterinarian care"
  },
  {
    name: "Nail Growth Cutting",
    description: "Professional nail trimming to ensure your dog's comfort and paw health.",
    price: "$25",
    icon: Scissors,
    image: "https://placehold.co/600x400.png",
    imageHint: "dog nail trimming"
  },
  {
    name: "Bath & Brush",
    description: "A refreshing bath with premium shampoo, followed by a thorough brushing.",
    price: "$40",
    icon: ShowerHead,
    image: "https://placehold.co/600x400.png",
    imageHint: "dog bath"
  },
]

export default function GroomingPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">Grooming Services</h1>
        <p className="text-muted-foreground">
          Book professional care for your furry friend.
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 space-y-6">
            <h2 className="text-2xl font-semibold font-headline">Our Services</h2>
            {services.map((service) => (
                <Card key={service.name} className="flex flex-col sm:flex-row overflow-hidden">
                    <div className="sm:w-1/3 h-48 sm:h-auto relative">
                        <Image src={service.image} alt={service.name} data-ai-hint={service.imageHint} layout="fill" objectFit="cover" />
                    </div>
                    <div className="flex-1">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <service.icon className="h-6 w-6 text-primary" />
                                {service.name}
                            </CardTitle>
                            <CardDescription>{service.description}</CardDescription>
                        </CardHeader>
                        <CardFooter>
                            <div className="text-lg font-bold">{service.price}</div>
                        </CardFooter>
                    </div>
                </Card>
            ))}
        </div>
        
        <div className="lg:col-span-2">
            <Card className="sticky top-20">
                <CardHeader>
                <CardTitle>Book an Appointment</CardTitle>
                <CardDescription>Select a service and time that works for you.</CardDescription>
                </CardHeader>
                <CardContent>
                <form className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="dog-name">Dog Name</Label>
                        <Input id="dog-name" placeholder="e.g., Buddy" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="service">Service</Label>
                        <Select>
                            <SelectTrigger id="service">
                                <SelectValue placeholder="Select a service" />
                            </SelectTrigger>
                            <SelectContent>
                                {services.map(s => <SelectItem key={s.name} value={s.name}>{s.name}</SelectItem>)}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="date">Date</Label>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                variant={"outline"}
                                className="w-full justify-start text-left font-normal"
                                >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                <span>Pick a date</span>
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0">
                                <Calendar mode="single" initialFocus />
                            </PopoverContent>
                        </Popover>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="time">Time</Label>
                        <Select>
                            <SelectTrigger id="time">
                                <SelectValue placeholder="Select a time slot" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="09:00">09:00 AM</SelectItem>
                                <SelectItem value="11:00">11:00 AM</SelectItem>
                                <SelectItem value="13:00">01:00 PM</SelectItem>
                                <SelectItem value="15:00">03:00 PM</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="notes">Notes</Label>
                        <Textarea id="notes" placeholder="Any special instructions?" />
                    </div>
                    <Button type="submit" className="w-full">Book Now</Button>
                </form>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  )
}
