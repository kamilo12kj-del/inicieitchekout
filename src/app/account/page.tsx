import Link from 'next/link';
import {
  Package,
  User,
  CreditCard,
  LogOut,
  ChevronRight,
} from 'lucide-react';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';

const accountLinks = [
  {
    name: 'My Orders',
    description: 'Track, return, or buy things again',
    icon: Package,
    href: '#',
  },
  {
    name: 'Profile & security',
    description: 'Edit login, name, and mobile number',
    icon: User,
    href: '#',
  },
  {
    name: 'Payment Options',
    description: 'Edit or add payment methods',
    icon: CreditCard,
    href: '#',
  },
];

export default function AccountPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 my-12">
      <header className="mb-8">
        <h1 className="text-4xl font-bold font-headline">My Account</h1>
        <p className="text-muted-foreground text-lg">
          Manage your account and view your order history.
        </p>
      </header>

      <Card className="mb-8">
        <CardHeader className="flex flex-row items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src="https://picsum.photos/seed/avatar/100/100" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div>
            <CardTitle className="text-2xl">John Doe</CardTitle>
            <CardDescription>john.doe@example.com</CardDescription>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {accountLinks.map((link) => (
          <Link href={link.href} key={link.name}>
            <Card className="h-full hover:bg-muted/50 transition-colors">
              <CardHeader className="flex flex-row items-center justify-between">
                <div className="flex items-center gap-4">
                  <link.icon className="w-8 h-8 text-primary" />
                  <div>
                    <CardTitle>{link.name}</CardTitle>
                    <CardDescription>{link.description}</CardDescription>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>

      <Separator className="my-8" />

      <div className="max-w-sm">
        <Button variant="outline" className="w-full justify-start gap-2">
          <LogOut className="w-5 h-5" />
          <span>Log Out</span>
        </Button>
      </div>
    </div>
  );
}
