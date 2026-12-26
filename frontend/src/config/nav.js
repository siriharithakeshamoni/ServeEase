import { LayoutDashboard, Search, CalendarCheck, Star, User, UserCog, Wrench, CalendarClock, Inbox, History, Users, Tags, ShieldAlert, Briefcase } from 'lucide-react'

// path is relative to /<role>/. `to` marks a link that leaves the dashboard.
export const navByRole = {
  customer: [
    { label: 'Dashboard', path: 'dashboard', icon: LayoutDashboard },
    { label: 'Browse Services', to: '/services', icon: Search },
    { label: 'My Bookings', path: 'bookings', icon: CalendarCheck },
    { label: 'Reviews and Ratings', path: 'reviews', icon: Star },
    { label: 'My Profile', path: 'profile', icon: User },
  ],
  provider: [
    { label: 'Dashboard', path: 'dashboard', icon: LayoutDashboard },
    { label: 'Booking Requests', path: 'requests', icon: Inbox },
    { label: 'Booking History', path: 'history', icon: History },
    { label: 'Manage Services', path: 'services', icon: Wrench },
    { label: 'Manage Availability', path: 'availability', icon: CalendarClock },
    { label: 'Manage Profile', path: 'profile', icon: UserCog },
    { label: 'Reviews', path: 'reviews', icon: Star },
  ],
  admin: [
    { label: 'Dashboard', path: 'dashboard', icon: LayoutDashboard },
    { label: 'Manage Customers', path: 'customers', icon: Users },
    { label: 'Manage Providers', path: 'providers', icon: Briefcase },
    { label: 'Manage Categories', path: 'categories', icon: Tags },
    { label: 'Manage Bookings', path: 'bookings', icon: CalendarCheck },
    { label: 'Reviews and Complaints', path: 'reviews', icon: ShieldAlert },
  ],
}
