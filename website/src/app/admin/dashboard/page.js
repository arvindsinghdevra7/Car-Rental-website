import { redirect } from 'next/navigation';

export default function DashboardPage() {
  // Directly redirect to the bookings page as requested by the user
  redirect('/admin/dashboard/bookings');
}
