import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge, BadgeProps } from '@/components/ui/badge';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const users = [
  { id: 'usr_1', name: 'Admin User', email: 'admin@elsanto.com', role: 'Admin', lastActive: '2 hours ago', avatar: 'https://picsum.photos/seed/user1/100/100' },
  { id: 'usr_2', name: 'Maria Garcia', email: 'maria@elsanto.com', role: 'Cashier', lastActive: '5 minutes ago', avatar: 'https://picsum.photos/seed/user2/100/100' },
  { id: 'usr_3', name: 'Juan Perez', email: 'juan@elsanto.com', role: 'Cashier', lastActive: '1 day ago', avatar: 'https://picsum.photos/seed/user3/100/100' },
  { id: 'usr_4', name: 'Sofia Lopez', email: 'sofia@elsanto.com', role: 'Kitchen Staff', lastActive: 'Online', avatar: 'https://picsum.photos/seed/user4/100/100' },
];

export default function UsersPage() {
  const getRoleBadge = (role: string): BadgeProps['variant'] => {
    if (role === 'Admin') return 'destructive';
    if (role === 'Cashier') return 'default';
    return 'secondary';
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Users & Roles</CardTitle>
          <CardDescription>Manage employee access and permissions.</CardDescription>
        </div>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add User
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Role</TableHead>
              <TableHead className='hidden sm:table-cell'>Last Active</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell className="font-medium">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={user.avatar} alt={user.name} />
                      <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div>{user.name}</div>
                      <div className="text-sm text-muted-foreground hidden md:inline">{user.email}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={getRoleBadge(user.role)}>{user.role}</Badge>
                </TableCell>
                <TableCell className='hidden sm:table-cell'>{user.lastActive}</TableCell>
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
                      <DropdownMenuItem>Change Role</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive focus:text-destructive-foreground focus:bg-destructive">Delete</DropdownMenuItem>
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
