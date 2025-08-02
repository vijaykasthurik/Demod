import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PawPrint, Calendar, ShoppingCart, Stethoscope } from "lucide-react"
import Link from "next/link"

const overviewCards = [
    {
        title: "My Pets",
        value: "2",
        icon: PawPrint,
        description: "Profiles managed",
        link: "/my-pet"
    },
    {
        title: "Upcoming Appointments",
        value: "1",
        icon: Calendar,
        description: "Grooming session",
        link: "/grooming"
    },
    {
        title: "Store Orders",
        value: "3",
        icon: ShoppingCart,
        description: "Pending delivery",
        link: "/store"
    },
    {
        title: "Health Records",
        value: "5",
        icon: Stethoscope,
        description: "Certificates available",
        link: "/certificates"
    },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">Welcome back, Pet Parent!</h1>
        <p className="text-muted-foreground">
          Here's a quick overview of what's happening in your Hound Hub.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {overviewCards.map((card) => (
          <Link href={card.link} key={card.title}>
            <Card className="hover:bg-accent transition-colors">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {card.title}
                </CardTitle>
                <card.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{card.value}</div>
                <p className="text-xs text-muted-foreground">
                  {card.description}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
      
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">No recent activity to show.</p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle>Quick Links</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
                <Link href="/my-pet" className="text-sm text-primary hover:underline">Add a new pet</Link>
                <Link href="/daily-planner" className="text-sm text-primary hover:underline">Generate a schedule</Link>
                <Link href="/grooming" className="text-sm text-primary hover:underline">Book grooming</Link>
                <Link href="/store" className="text-sm text-primary hover:underline">Browse the store</Link>
            </CardContent>
        </Card>
      </div>

    </div>
  )
}
