import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart } from "lucide-react"

const products = [
  { title: "Organic Chicken Kibble", image: "https://placehold.co/600x400.png", imageHint: "dog food", price: "$59.99", description: "All-natural, grain-free kibble for adult dogs.", tag: "Best Seller", category: "food" },
  { title: "Plush Squeaky Toy", image: "https://placehold.co/600x400.png", imageHint: "dog toy", price: "$12.50", description: "Durable and fun plush toy to keep your dog entertained.", category: "toys" },
  { title: "Leather Leash", image: "https://placehold.co/600x400.png", imageHint: "dog leash", price: "$24.99", description: "Stylish and strong leather leash for daily walks.", category: "accessories" },
  { title: "Hypoallergenic Shampoo", image: "https://placehold.co/600x400.png", imageHint: "dog shampoo", price: "$18.00", description: "Gentle shampoo for dogs with sensitive skin.", category: "grooming" },
  { title: "Dental Chews (30-pack)", image: "https://placehold.co/600x400.png", imageHint: "dog treats", price: "$22.99", description: "Helps clean teeth and freshen breath.", tag: "New", category: "treats" },
  { title: "Cozy Dog Bed", image: "https://placehold.co/600x400.png", imageHint: "dog bed", price: "$75.00", description: "Orthopedic memory foam bed for a great night's sleep.", category: "accessories" },
  { title: "Interactive Puzzle Toy", image: "https://placehold.co/600x400.png", imageHint: "dog puzzle", price: "$19.99", description: "Challenges your dog's mind and reduces boredom.", category: "toys" },
  { title: "Stainless Steel Bowls", image: "https://placehold.co/600x400.png", imageHint: "dog bowl", price: "$15.99", description: "Set of two durable, non-slip food and water bowls.", category: "accessories" },
  { title: "Gourmet Lamb Treats", image: "https://placehold.co/600x400.png", imageHint: "dog food", price: "$9.99", description: "High-protein lamb treats for training.", category: "treats" },
  { title: "Waterproof Dog Coat", image: "https://placehold.co/600x400.png", imageHint: "dog coat", price: "$35.50", description: "Keep your dog warm and dry on rainy days.", tag: "Sale", category: "accessories" },
  { title: "Puppy Starter Kit", image: "https://placehold.co/600x400.png", imageHint: "puppy supplies", price: "$89.99", description: "All the essentials for your new puppy.", category: "accessories" },
  { title: "Salmon Oil Supplement", image: "https://placehold.co/600x400.png", imageHint: "dog supplement", price: "$28.00", description: "Promotes a healthy coat and skin.", category: "grooming" },
  { title: "Tough-Chew Rubber Bone", image: "https://placehold.co/600x400.png", imageHint: "dog chew toy", price: "$14.99", description: "For the most aggressive chewers.", category: "toys" },
  { title: "Portable Water Bottle", image: "https://placehold.co/600x400.png", imageHint: "dog water bottle", price: "$17.00", description: "Perfect for hikes and travel.", category: "accessories" },
  { title: "Soothing Paw Balm", image: "https://placehold.co/600x400.png", imageHint: "dog paw care", price: "$11.50", description: "Heals and protects dry, cracked paws.", category: "grooming" },
  { title: "Grain-Free Salmon Recipe", image: "https://placehold.co/600x400.png", imageHint: "dog food", price: "$64.99", description: "Rich in omega-3s for a shiny coat.", category: "food" },
  { title: "Rope Tug Toy", image: "https://placehold.co/600x400.png", imageHint: "rope toy", price: "$8.99", description: "Great for interactive play and dental health.", category: "toys" },
  { title: "Car Seat Cover", image: "https://placehold.co/600x400.png", imageHint: "car seat cover", price: "$29.99", description: "Protect your car seats from fur and scratches.", category: "accessories" },
  { title: "Freeze-Dried Beef Treats", image: "https://placehold.co/600x400.png", imageHint: "dog treats", price: "$15.00", description: "Single-ingredient, high-value reward.", category: "treats" },
  { title: "Professional Grooming Brush", image: "https://placehold.co/600x400.png", imageHint: "dog brush", price: "$16.50", description: "Reduces shedding and detangles fur.", category: "grooming" },
];

export default function StorePage() {
  return (
    <div className="space-y-6">
       <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">Hound Hub Store</h1>
        <p className="text-muted-foreground">
          Curated products for the health and happiness of your dog.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <Card key={product.title} className="flex flex-col overflow-hidden group">
            <CardHeader className="p-0 relative">
                <div className="aspect-square w-full relative">
                     <Image src={product.image} alt={product.title} layout="fill" objectFit="cover" data-ai-hint={product.imageHint} className="group-hover:scale-105 transition-transform duration-300" />
                </div>
                {product.tag && <Badge className="absolute top-2 right-2">{product.tag}</Badge>}
            </CardHeader>
            <CardContent className="p-4 flex-1 flex flex-col">
              <h3 className="font-semibold text-lg">{product.title}</h3>
              <p className="text-sm text-muted-foreground flex-1">{product.description}</p>
              <p className="text-xl font-bold mt-2">{product.price}</p>
            </CardContent>
            <CardFooter className="p-4 pt-0">
                <Button className="w-full">
                    <ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart
                </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
