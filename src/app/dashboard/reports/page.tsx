'use client';

import { SalesChart } from '@/components/sales-chart';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CalendarDateRangePicker } from '@/components/date-range-picker';
import { DollarSign, ShoppingCart, BarChart, Users } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const topProducts = [
    { name: 'Tacos al Pastor', sold: 1204, revenue: 3010.00 },
    { name: 'Burrito (Asada)', sold: 850, revenue: 6800.00 },
    { name: 'Nachos Supreme', sold: 630, revenue: 5670.00 },
];

export default function ReportsPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="text-2xl font-bold font-headline">Sales Reports</h1>
                <CalendarDateRangePicker />
            </div>
            <Tabs defaultValue="overview">
                <TabsList className='grid w-full grid-cols-3'>
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="products">By Product</TabsTrigger>
                    <TabsTrigger value="categories">By Category</TabsTrigger>
                </TabsList>
                <TabsContent value="overview" className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                                <DollarSign className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">$45,231.89</div>
                                <p className="text-xs text-muted-foreground">+20.1% from last month</p>
                            </CardContent>
                        </Card>
                         <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                                <ShoppingCart className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">2,134</div>
                                <p className="text-xs text-muted-foreground">+5.2% from last month</p>
                            </CardContent>
                        </Card>
                         <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">Avg. Order Value</CardTitle>
                                <BarChart className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">$21.19</div>
                                <p className="text-xs text-muted-foreground">+1.1% from last month</p>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">New Customers</CardTitle>
                                <Users className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">87</div>
                                <p className="text-xs text-muted-foreground">+12 since last month</p>
                            </CardContent>
                        </Card>
                    </div>
                    <Card>
                        <CardHeader>
                            <CardTitle>Sales Over Time</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <SalesChart />
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="products">
                  <Card>
                    <CardHeader>
                        <CardTitle>Top Selling Products</CardTitle>
                        <CardDescription>Your best-performing products in the selected period.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Product</TableHead>
                                    <TableHead>Units Sold</TableHead>
                                    <TableHead className="text-right">Revenue</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {topProducts.map((product) => (
                                    <TableRow key={product.name}>
                                        <TableCell className="font-medium">{product.name}</TableCell>
                                        <TableCell>{product.sold}</TableCell>
                                        <TableCell className="text-right">${product.revenue.toFixed(2)}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                  </Card>
                </TabsContent>
                <TabsContent value="categories">
                  <Card>
                    <CardHeader><CardTitle>Category Performance</CardTitle></CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">Category sales reports will be shown here.</p>
                    </CardContent>
                  </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
