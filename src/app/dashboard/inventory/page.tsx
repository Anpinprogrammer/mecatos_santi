import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge, BadgeProps } from '@/components/ui/badge';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

const inventoryItems = [
    { id: 1, name: 'Tortillas de Maíz', category: 'Basics', stock: 500, price: 0.1, status: 'In Stock' },
    { id: 2, name: 'Carne al Pastor', category: 'Proteins', stock: 20, price: 15.0, status: 'In Stock' },
    { id: 3, name: 'Carne Asada', category: 'Proteins', stock: 5, price: 18.0, status: 'Low Stock' },
    { id: 4, name: 'Queso Oaxaca', category: 'Dairy', stock: 15, price: 10.0, status: 'In Stock' },
    { id: 5, name: 'Aguacate', category: 'Produce', stock: 30, price: 1.0, status: 'In Stock' },
    { id: 6, name: 'Tomate', category: 'Produce', stock: 0, price: 2.0, status: 'Out of Stock' },
    { id: 7, name: 'Cebolla', category: 'Produce', stock: 40, price: 1.5, status: 'In Stock' },
    { id: 8, name: 'Piña', category: 'Produce', stock: 10, price: 2.5, status: 'Low Stock' },
];

export default function InventoryPage() {
  const getBadgeVariant = (status: string): BadgeProps['variant'] => {
    switch(status) {
        case 'In Stock': return 'secondary';
        case 'Low Stock': return 'default';
        case 'Out of Stock': return 'destructive';
        default: return 'outline';
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Inventory</CardTitle>
          <CardDescription>Manage your ingredients and stock levels.</CardDescription>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Item
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Item Name</TableHead>
              <TableHead className='hidden md:table-cell'>Category</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead className='hidden md:table-cell'>Price/unit</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {inventoryItems.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="font-medium">{item.name}</TableCell>
                <TableCell className='hidden md:table-cell'>{item.category}</TableCell>
                <TableCell>{item.stock} units</TableCell>
                <TableCell className='hidden md:table-cell'>${item.price.toFixed(2)}</TableCell>
                <TableCell>
                  <Badge variant={getBadgeVariant(item.status)}>{item.status}</Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <DropdownMenuItem>Edit</DropdownMenuItem>
                      <DropdownMenuItem>Delete</DropdownMenuItem>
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
