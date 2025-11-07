import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge, BadgeProps } from '@/components/ui/badge';
import { MoreHorizontal } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

const invoices = [
    { id: 'INV-001', date: '2024-07-20', customer: 'John Doe', total: 25.50, status: 'Paid' },
    { id: 'INV-002', date: '2024-07-20', customer: 'Jane Smith', total: 15.75, status: 'Paid' },
    { id: 'INV-003', date: '2024-07-19', customer: 'Walk-in', total: 8.00, status: 'Paid' },
    { id: 'INV-004', date: '2024-07-19', customer: 'Mike Johnson', total: 45.00, status: 'Void' },
    { id: 'INV-005', date: '2024-07-18', customer: 'Catering Co.', total: 250.00, status: 'Pending' },
];

export default function InvoicesPage() {
    const getStatusBadge = (status: string): BadgeProps['variant'] => {
        switch(status) {
            case 'Paid': return 'secondary';
            case 'Pending': return 'default';
            case 'Void': return 'destructive';
            default: return 'outline';
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Invoice History</CardTitle>
                <CardDescription>View and manage past invoices.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Invoice ID</TableHead>
                            <TableHead className="hidden sm:table-cell">Date</TableHead>
                            <TableHead>Customer</TableHead>
                            <TableHead className="text-right">Total</TableHead>
                            <TableHead className="hidden sm:table-cell">Status</TableHead>
                            <TableHead><span className="sr-only">Actions</span></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {invoices.map((invoice) => (
                            <TableRow key={invoice.id}>
                                <TableCell className="font-medium">{invoice.id}</TableCell>
                                <TableCell className="hidden sm:table-cell">{invoice.date}</TableCell>
                                <TableCell>{invoice.customer}</TableCell>
                                <TableCell className="text-right">${invoice.total.toFixed(2)}</TableCell>
                                <TableCell className="hidden sm:table-cell">
                                    <Badge variant={getStatusBadge(invoice.status)}>{invoice.status}</Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button aria-haspopup="true" size="icon" variant="ghost">
                                                <MoreHorizontal className="h-4 w-4" />
                                                <span className="sr-only">Toggle menu</span>
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                            <DropdownMenuItem>View Details</DropdownMenuItem>
                                            <DropdownMenuItem>Print</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
