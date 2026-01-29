'use client';

import type { Key } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { mockOrders } from '@/lib/orders';
import { formatCurrency } from '@/lib/utils';
import type { Order } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const getStatusVariant = (status: Order['status']) => {
  switch (status) {
    case 'Pending':
      return 'secondary';
    case 'Shipped':
      return 'default';
    case 'Delivered':
      return 'outline';
    case 'Cancelled':
      return 'destructive';
    default:
      return 'default';
  }
};

export default function AdminOrdersPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 my-12">
      <header className="mb-8">
        <h1 className="text-4xl font-bold font-headline">Order Management</h1>
        <p className="text-muted-foreground text-lg">
          View and manage customer orders.
        </p>
      </header>

      <Card>
        <CardHeader>
            <CardTitle>All Orders</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[100px]">Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Items</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockOrders.map((order: Order) => (
                <TableRow key={order.id}>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>{order.customerName}</TableCell>
                  <TableCell>{order.orderDate}</TableCell>
                  <TableCell>{order.itemCount}</TableCell>
                  <TableCell className="text-right">
                    {formatCurrency(order.total)}
                  </TableCell>
                  <TableCell>
                    <Select defaultValue={order.status}>
                      <SelectTrigger className="w-[120px]">
                        <SelectValue>
                           <Badge variant={getStatusVariant(order.status)}>{order.status}</Badge>
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        {(['Pending', 'Shipped', 'Delivered', 'Cancelled'] as const).map(
                          (status: Order['status'], index: Key) => (
                            <SelectItem key={index} value={status}>
                              {status}
                            </SelectItem>
                          )
                        )}
                      </SelectContent>
                    </Select>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
