import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

const certificates = [
  {
    dogName: "Buddy",
    service: "Thduppu Oosi (Deworming)",
    date: "2024-07-15",
    vet: "Dr. Smith",
    url: "#",
    status: "Completed",
  },
  {
    dogName: "Lucy",
    service: "Nail Growth Cutting",
    date: "2024-07-12",
    vet: "Dr. Pawson",
    url: "#",
    status: "Completed",
  },
  {
    dogName: "Max",
    service: "Full Bath",
    date: "2024-07-10",
    vet: "Groomer Jane",
    url: "#",
    status: "Completed",
  },
  {
    dogName: "Daisy",
    service: "Thduppu Oosi (Deworming)",
    date: "2024-06-28",
    vet: "Dr. Smith",
    url: "#",
    status: "Completed",
  },
  {
    dogName: "Rocky",
    service: "Nail Growth Cutting",
    date: "2024-06-25",
    vet: "Dr. Pawson",
    url: "#",
    status: "Completed",
  },
];


export default function CertificatesPage() {
  return (
    <div className="space-y-6">
       <div>
        <h1 className="text-3xl font-bold font-headline tracking-tight">Certificates</h1>
        <p className="text-muted-foreground">
          View and download certificates for all completed services for your pets.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Service History</CardTitle>
          <CardDescription>A complete record of all services and their certificates.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Dog Name</TableHead>
                <TableHead>Service Completed</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Vet/Staff</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {certificates.map((cert, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{cert.dogName}</TableCell>
                  <TableCell>{cert.service}</TableCell>
                  <TableCell>{cert.date}</TableCell>
                  <TableCell>{cert.vet}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" asChild>
                      <a href={cert.url} download>
                        <Download className="h-4 w-4" />
                        <span className="sr-only">Download Certificate</span>
                      </a>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
