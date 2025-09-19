import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Users, GraduationCap, BookOpen, Calendar, AlertCircle, DollarSign, UserCheck } from "lucide-react"
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"

export default function SchoolDashboard() {
  return (
    <div className="h-full w-full">
    <SidebarInset>
      <div className="min-h-screen  bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-900 dark:to-indigo-900">
        <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-blue-200 dark:border-gray-700 sticky top-0 z-50">
          <div className="flex items-center gap-2 px-4 py-3">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <div className="flex items-center justify-between w-full">
              <div>
                <h1 className="text-lg font-semibold text-gray-900 dark:text-white">Dashboard Overview</h1>
                <p className="text-sm text-gray-600 dark:text-gray-300">Welcome back, Administrator</p>
              </div>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-blue-200 dark:border-gray-700">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">Total Students</CardTitle>
                <Users className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">1,247</div>
                <p className="text-xs text-green-600 dark:text-green-400">+12 from last month</p>
              </CardContent>
            </Card>

            <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-blue-200 dark:border-gray-700">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">Active Teachers</CardTitle>
                <GraduationCap className="h-4 w-4 text-indigo-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">89</div>
                <p className="text-xs text-blue-600 dark:text-blue-400">+3 new hires</p>
              </CardContent>
            </Card>

            <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-blue-200 dark:border-gray-700">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">Attendance Rate</CardTitle>
                <UserCheck className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">94.2%</div>
                <p className="text-xs text-green-600 dark:text-green-400">+2.1% from yesterday</p>
              </CardContent>
            </Card>

            <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-blue-200 dark:border-gray-700">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">
                  Revenue (Monthly)
                </CardTitle>
                <DollarSign className="h-4 w-4 text-purple-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900 dark:text-white">$124,500</div>
                <p className="text-xs text-purple-600 dark:text-purple-400">+8.2% from last month</p>
              </CardContent>
            </Card>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-6">
              {/* Quick Actions */}
              <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-blue-200 dark:border-gray-700">
                <CardHeader>
                  <CardTitle className="text-gray-900 dark:text-white">Quick Actions</CardTitle>
                  <CardDescription>Frequently used administrative tasks</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Button className="h-20 flex flex-col items-center justify-center space-y-2 bg-blue-600 hover:bg-blue-700">
                      <Users className="w-6 h-6" />
                      <span className="text-sm">Add Student</span>
                    </Button>
                    <Button className="h-20 flex flex-col items-center justify-center space-y-2 bg-indigo-600 hover:bg-indigo-700">
                      <GraduationCap className="w-6 h-6" />
                      <span className="text-sm">Add Teacher</span>
                    </Button>
                    <Button className="h-20 flex flex-col items-center justify-center space-y-2 bg-purple-600 hover:bg-purple-700">
                      <BookOpen className="w-6 h-6" />
                      <span className="text-sm">New Course</span>
                    </Button>
                    <Button className="h-20 flex flex-col items-center justify-center space-y-2 bg-green-600 hover:bg-green-700">
                      <Calendar className="w-6 h-6" />
                      <span className="text-sm">Schedule</span>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activities */}
              <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-blue-200 dark:border-gray-700">
                <CardHeader>
                  <CardTitle className="text-gray-900 dark:text-white">Recent Activities</CardTitle>
                  <CardDescription>Latest updates and activities in your school</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      {
                        action: "New student enrollment",
                        details: "Sarah Johnson enrolled in Grade 10-A",
                        time: "2 hours ago",
                        type: "enrollment",
                      },
                      {
                        action: "Grade submission",
                        details: "Math teacher submitted grades for Grade 9-B",
                        time: "4 hours ago",
                        type: "grades",
                      },
                      {
                        action: "Fee payment received",
                        details: "$2,500 payment from John Smith (Grade 8-C)",
                        time: "6 hours ago",
                        type: "payment",
                      },
                      {
                        action: "Attendance marked",
                        details: "Morning attendance completed for all classes",
                        time: "8 hours ago",
                        type: "attendance",
                      },
                    ].map((activity, index) => (
                      <div
                        key={index}
                        className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50"
                      >
                        <div
                          className={`w-2 h-2 rounded-full mt-2 ${
                            activity.type === "enrollment"
                              ? "bg-blue-500"
                              : activity.type === "grades"
                                ? "bg-green-500"
                                : activity.type === "payment"
                                  ? "bg-purple-500"
                                  : "bg-orange-500"
                          }`}
                        />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{activity.action}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-300">{activity.details}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Today's Schedule */}
              <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-blue-200 dark:border-gray-700">
                <CardHeader>
                  <CardTitle className="text-gray-900 dark:text-white">Today's Schedule</CardTitle>
                  <CardDescription>Upcoming events and classes</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { time: "09:00 AM", event: "Staff Meeting", room: "Conference Room" },
                      { time: "11:30 AM", event: "Parent-Teacher Conference", room: "Room 201" },
                      { time: "02:00 PM", event: "Grade 12 Assembly", room: "Main Hall" },
                      { time: "04:00 PM", event: "Sports Practice", room: "Gymnasium" },
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center space-x-3 p-2 rounded-lg bg-gray-50 dark:bg-gray-700/50"
                      >
                        <div className="w-12 text-xs font-medium text-blue-600 dark:text-blue-400">{item.time}</div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{item.event}</p>
                          <p className="text-xs text-gray-600 dark:text-gray-300">{item.room}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Alerts & Notifications */}
              <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-blue-200 dark:border-gray-700">
                <CardHeader>
                  <CardTitle className="text-gray-900 dark:text-white flex items-center">
                    <AlertCircle className="w-4 h-4 mr-2 text-orange-500" />
                    Alerts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
                      <div className="flex items-center justify-between">
                        <Badge variant="destructive" className="text-xs">
                          High Priority
                        </Badge>
                        <span className="text-xs text-gray-500">2 min ago</span>
                      </div>
                      <p className="text-sm text-red-800 dark:text-red-200 mt-1">
                        Server maintenance scheduled for tonight
                      </p>
                    </div>

                    <div className="p-3 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800">
                      <div className="flex items-center justify-between">
                        <Badge variant="secondary" className="text-xs">
                          Medium
                        </Badge>
                        <span className="text-xs text-gray-500">1 hour ago</span>
                      </div>
                      <p className="text-sm text-yellow-800 dark:text-yellow-200 mt-1">
                        15 students pending fee payment
                      </p>
                    </div>

                    <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                      <div className="flex items-center justify-between">
                        <Badge variant="secondary" className="text-xs">
                          Info
                        </Badge>
                        <span className="text-xs text-gray-500">3 hours ago</span>
                      </div>
                      <p className="text-sm text-blue-800 dark:text-blue-200 mt-1">New curriculum updates available</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Performance Overview */}
              <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-blue-200 dark:border-gray-700">
                <CardHeader>
                  <CardTitle className="text-gray-900 dark:text-white">Performance Overview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Academic Performance
                        </span>
                        <span className="text-sm text-gray-600 dark:text-gray-400">87%</span>
                      </div>
                      <Progress value={87} className="h-2" />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          Teacher Satisfaction
                        </span>
                        <span className="text-sm text-gray-600 dark:text-gray-400">92%</span>
                      </div>
                      <Progress value={92} className="h-2" />
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Parent Engagement</span>
                        <span className="text-sm text-gray-600 dark:text-gray-400">78%</span>
                      </div>
                      <Progress value={78} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </SidebarInset>
    </div>
  )
}
