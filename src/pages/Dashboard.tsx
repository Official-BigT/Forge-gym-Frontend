import { DashboardLayout } from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Calendar, TrendingUp, Trophy, Clock, Bell } from 'lucide-react';
import { useApp } from '@/contexts/AppContext';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const { user, subscriptions, bookings, announcements, workoutLogs } = useApp();
  const userSubscription = subscriptions.find(s => s.memberId === user?.id);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Section */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}!</h1>
          <p className="text-muted-foreground">Here's what's happening with your fitness journey</p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-4">
          <Card className="shadow-card">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">This Month</p>
                  <h3 className="text-2xl font-bold">16</h3>
                  <p className="text-xs text-muted-foreground mt-1">Check-ins</p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Workouts</p>
                  <h3 className="text-2xl font-bold">{workoutLogs.length}</h3>
                  <p className="text-xs text-muted-foreground mt-1">This week</p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Classes Booked</p>
                  <h3 className="text-2xl font-bold">{bookings.length}</h3>
                  <p className="text-xs text-muted-foreground mt-1">Upcoming</p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Goal Progress</p>
                  <h3 className="text-2xl font-bold">75%</h3>
                  <p className="text-xs text-muted-foreground mt-1">Monthly target</p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Trophy className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Subscription & Quick Actions */}
          <div className="lg:col-span-2 space-y-6">
            {/* Active Subscription */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Active Subscription</span>
                  <Badge variant={userSubscription?.status === 'active' ? 'default' : 'secondary'}>
                    {userSubscription?.status || 'No Plan'}
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Premium Plan</span>
                    <span className="font-medium">$49.99/month</span>
                  </div>
                  <Progress value={60} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-2">
                    Renews on {new Date(userSubscription?.endDate || '').toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Link to="/dashboard/subscription" className="flex-1">
                    <Button variant="outline" className="w-full">Manage Plan</Button>
                  </Link>
                  <Link to="/plans" className="flex-1">
                    <Button className="w-full">Upgrade</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Bookings */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Upcoming Classes</CardTitle>
              </CardHeader>
              <CardContent>
                {bookings.length > 0 ? (
                  <div className="space-y-3">
                    {bookings.map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div>
                          <div className="font-medium">{booking.className}</div>
                          <div className="text-sm text-muted-foreground">{booking.timeslot}</div>
                        </div>
                        <Badge variant="secondary">{booking.status}</Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Calendar className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p>No upcoming classes booked</p>
                    <Link to="/classes">
                      <Button variant="outline" size="sm" className="mt-3">Browse Classes</Button>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Announcements & Quick Links */}
          <div className="space-y-6">
            {/* Announcements */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-primary" />
                  Announcements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {announcements.map((announcement) => (
                    <div key={announcement.id} className="pb-3 border-b last:border-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h4 className="font-medium text-sm">{announcement.title}</h4>
                        <Badge variant="secondary" className="text-xs">{announcement.priority}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{announcement.message}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(announcement.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link to="/dashboard/qr">
                  <Button variant="outline" className="w-full justify-start">
                    <Clock className="h-4 w-4 mr-2" />
                    Check In Now
                  </Button>
                </Link>
                <Link to="/classes">
                  <Button variant="outline" className="w-full justify-start">
                    <Calendar className="h-4 w-4 mr-2" />
                    Book a Class
                  </Button>
                </Link>
                <Link to="/dashboard/workout">
                  <Button variant="outline" className="w-full justify-start">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    Log Workout
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}