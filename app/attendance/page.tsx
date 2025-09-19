"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Search,
  CalendarIcon,
  UserCheck,
  UserX,
  Clock,
  Download,
  Users,
  GraduationCap,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react"
import Link from "next/link"
import { format } from "date-fns"

// Mock attendance data
const mockStudents = [
  {
    id: "STU001",
    firstName: "Emma",
    lastName: "Johnson",
    grade: "10",
    section: "A",
    rollNumber: "001",
  },
  {
    id: "STU002",
    firstName: "Liam",
    lastName: "Smith",
    grade: "10",
    section: "A",
    rollNumber: "002",
  },
  {
    id: "STU003",
    firstName: "Sophia",
    lastName: "Davis",
    grade: "10",
    section: "A",
    rollNumber: "003",
  },
  {
    id: "STU004",
    firstName: "Noah",
    lastName: "Wilson",
    grade: "10",
    section: "A",
    rollNumber: "004",
  },
  {
    id: "STU005",
    firstName: "Olivia",
    lastName: "Brown",
    grade: "10",
    section: "A",
    rollNumber: "005",
  },
]

const mockAttendanceRecords = [
  {
    date: "2024-01-15",
    grade: "10",
    section: "A",
    records: [
      { studentId: "STU001", status: "present", time: "08:30" },
      { studentId: "STU002", status: "absent", time: null },
      { studentId: "STU003", status: "present", time: "08:25" },
      { studentId: "STU004", status: "late", time: "09:15" },
      { studentId: "STU005", status: "present", time: "08:20" },
    ],
  },
  {
    date: "2024-01-14",
    grade: "10",
    section: "A",
    records: [
      { studentId: "STU001", status: "present", time: "08:30" },
      { studentId: "STU002", status: "present", time: "08:35" },
      { studentId: "STU003", status: "absent", time: null },
      { studentId: "STU004", status: "present", time: "08:28" },
      { studentId: "STU005", status: "late", time: "09:10" },
    ],
  },
]

export default function AttendancePage() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const [selectedGrade, setSelectedGrade] = useState("10")
  const [selectedSection, setSelectedSection] = useState("A")
  const [attendanceData, setAttendanceData] = useState<any>({})
  const [searchTerm, setSearchTerm] = useState("")
  const [activeTab, setActiveTab] = useState("mark")

  // Initialize attendance data for selected date/class
  const initializeAttendance = () => {
    const dateStr = format(selectedDate, "yyyy-MM-dd")
    const key = `${dateStr}-${selectedGrade}-${selectedSection}`

    if (!attendanceData[key]) {
      const newData = { ...attendanceData }
      newData[key] = mockStudents.map((student) => ({
        studentId: student.id,
        status: "present",
        time: format(new Date(), "HH:mm"),
      }))
      setAttendanceData(newData)
    }
  }

  const updateAttendance = (studentId: string, status: string) => {
    const dateStr = format(selectedDate, "yyyy-MM-dd")
    const key = `${dateStr}-${selectedGrade}-${selectedSection}`

    const newData = { ...attendanceData }
    if (!newData[key]) {
      initializeAttendance()
      return
    }

    const recordIndex = newData[key].findIndex((record: any) => record.studentId === studentId)
    if (recordIndex !== -1) {
      newData[key][recordIndex] = {
        ...newData[key][recordIndex],
        status,
        time: status === "absent" ? null : format(new Date(), "HH:mm"),
      }
      setAttendanceData(newData)
    }
  }

  const getAttendanceStatus = (studentId: string) => {
    const dateStr = format(selectedDate, "yyyy-MM-dd")
    const key = `${dateStr}-${selectedGrade}-${selectedSection}`

    if (!attendanceData[key]) return "present"

    const record = attendanceData[key].find((record: any) => record.studentId === studentId)
    return record?.status || "present"
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "present":
        return (
          <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
            <CheckCircle className="w-3 h-3 mr-1" />
            Present
          </Badge>
        )
      case "absent":
        return (
          <Badge className="bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400">
            <XCircle className="w-3 h-3 mr-1" />
            Absent
          </Badge>
        )
      case "late":
        return (
          <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400">
            <AlertCircle className="w-3 h-3 mr-1" />
            Late
          </Badge>
        )
      default:
        return null
    }
  }

  const filteredStudents = mockStudents.filter(
    (student) =>
      student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.rollNumber.includes(searchTerm),
  )

  const getAttendanceStats = () => {
    const dateStr = format(selectedDate, "yyyy-MM-dd")
    const key = `${dateStr}-${selectedGrade}-${selectedSection}`
    const records = attendanceData[key] || []

    const present = records.filter((r: any) => r.status === "present").length
    const absent = records.filter((r: any) => r.status === "absent").length
    const late = records.filter((r: any) => r.status === "late").length
    const total = mockStudents.length

    return { present, absent, late, total }
  }

  const stats = getAttendanceStats()

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-blue-900 dark:to-indigo-900">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-blue-200 dark:border-gray-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-white" />
                </div>
                <span className="font-semibold text-gray-900 dark:text-white">EduManage Pro</span>
              </Link>
              <div className="h-6 w-px bg-gray-300 dark:bg-gray-600" />
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">Attendance Management</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-blue-200 dark:border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">Present Today</CardTitle>
              <UserCheck className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats.present}</div>
              <p className="text-xs text-green-600 dark:text-green-400">
                {stats.total > 0 ? Math.round((stats.present / stats.total) * 100) : 0}% attendance
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-blue-200 dark:border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">Absent Today</CardTitle>
              <UserX className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats.absent}</div>
              <p className="text-xs text-red-600 dark:text-red-400">
                {stats.total > 0 ? Math.round((stats.absent / stats.total) * 100) : 0}% absent
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-blue-200 dark:border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">Late Arrivals</CardTitle>
              <Clock className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats.late}</div>
              <p className="text-xs text-yellow-600 dark:text-yellow-400">
                {stats.total > 0 ? Math.round((stats.late / stats.total) * 100) : 0}% late
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-blue-200 dark:border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">Total Students</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</div>
              <p className="text-xs text-blue-600 dark:text-blue-400">In selected class</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-blue-200 dark:border-gray-700">
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
              <div>
                <CardTitle className="text-gray-900 dark:text-white">Attendance Management</CardTitle>
                <CardDescription>Mark and track student attendance</CardDescription>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                {/* Date Picker */}
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full sm:w-auto bg-transparent">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {format(selectedDate, "PPP")}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={(date) => date && setSelectedDate(date)}
                    />
                  </PopoverContent>
                </Popover>

                {/* Class Selection */}
                <div className="flex gap-2">
                  <Select value={selectedGrade} onValueChange={setSelectedGrade}>
                    <SelectTrigger className="w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="9">Grade 9</SelectItem>
                      <SelectItem value="10">Grade 10</SelectItem>
                      <SelectItem value="11">Grade 11</SelectItem>
                      <SelectItem value="12">Grade 12</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select value={selectedSection} onValueChange={setSelectedSection}>
                    <SelectTrigger className="w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A">Section A</SelectItem>
                      <SelectItem value="B">Section B</SelectItem>
                      <SelectItem value="C">Section C</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Export
                </Button>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="mark">Mark Attendance</TabsTrigger>
                <TabsTrigger value="reports">Reports</TabsTrigger>
              </TabsList>

              <TabsContent value="mark" className="space-y-4">
                {/* Search */}
                <div className="flex items-center space-x-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search students..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Button onClick={initializeAttendance} className="bg-gradient-to-r from-blue-600 to-indigo-600">
                    Initialize Attendance
                  </Button>
                </div>

                {/* Attendance Table */}
                <div className="rounded-md border border-gray-200 dark:border-gray-700">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50 dark:bg-gray-800/50">
                        <TableHead>Roll No.</TableHead>
                        <TableHead>Student</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Time</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredStudents.map((student) => {
                        const status = getAttendanceStatus(student.id)
                        const dateStr = format(selectedDate, "yyyy-MM-dd")
                        const key = `${dateStr}-${selectedGrade}-${selectedSection}`
                        const record = attendanceData[key]?.find((r: any) => r.studentId === student.id)

                        return (
                          <TableRow key={student.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                            <TableCell className="font-mono">{student.rollNumber}</TableCell>
                            <TableCell>
                              <div className="flex items-center space-x-3">
                                <Avatar>
                                  <AvatarImage
                                    src={`/ceholder-svg-key-student-att-height-32-width-32-te.jpg?key=student-att&height=32&width=32&text=${student.firstName[0]}${student.lastName[0]}`}
                                  />
                                  <AvatarFallback>
                                    {student.firstName[0]}
                                    {student.lastName[0]}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <div className="font-medium text-gray-900 dark:text-white">
                                    {student.firstName} {student.lastName}
                                  </div>
                                  <div className="text-sm text-gray-500 dark:text-gray-400">{student.id}</div>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>{getStatusBadge(status)}</TableCell>
                            <TableCell className="text-sm text-gray-600 dark:text-gray-300">
                              {record?.time || "-"}
                            </TableCell>
                            <TableCell>
                              <div className="flex space-x-2">
                                <Button
                                  size="sm"
                                  variant={status === "present" ? "default" : "outline"}
                                  onClick={() => updateAttendance(student.id, "present")}
                                  className={
                                    status === "present"
                                      ? "bg-green-600 hover:bg-green-700"
                                      : "hover:bg-green-50 hover:text-green-600"
                                  }
                                >
                                  <CheckCircle className="w-4 h-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant={status === "absent" ? "default" : "outline"}
                                  onClick={() => updateAttendance(student.id, "absent")}
                                  className={
                                    status === "absent"
                                      ? "bg-red-600 hover:bg-red-700"
                                      : "hover:bg-red-50 hover:text-red-600"
                                  }
                                >
                                  <XCircle className="w-4 h-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant={status === "late" ? "default" : "outline"}
                                  onClick={() => updateAttendance(student.id, "late")}
                                  className={
                                    status === "late"
                                      ? "bg-yellow-600 hover:bg-yellow-700"
                                      : "hover:bg-yellow-50 hover:text-yellow-600"
                                  }
                                >
                                  <AlertCircle className="w-4 h-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                </div>

                {filteredStudents.length === 0 && (
                  <div className="text-center py-8">
                    <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500 dark:text-gray-400">No students found matching your criteria.</p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="reports" className="space-y-4">
                <AttendanceReports />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// Attendance Reports Component
function AttendanceReports() {
  const [reportType, setReportType] = useState("daily")
  const [selectedMonth, setSelectedMonth] = useState(format(new Date(), "yyyy-MM"))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Attendance Reports</h3>
        <div className="flex gap-2">
          <Select value={reportType} onValueChange={setReportType}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="daily">Daily</SelectItem>
              <SelectItem value="weekly">Weekly</SelectItem>
              <SelectItem value="monthly">Monthly</SelectItem>
            </SelectContent>
          </Select>
          <Input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="w-40"
          />
        </div>
      </div>

      {/* Sample Report Data */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Class-wise Attendance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { class: "10-A", present: 28, total: 30, percentage: 93.3 },
                { class: "10-B", present: 25, total: 28, percentage: 89.3 },
                { class: "11-A", present: 30, total: 32, percentage: 93.8 },
                { class: "11-B", present: 27, total: 29, percentage: 93.1 },
              ].map((item) => (
                <div
                  key={item.class}
                  className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
                >
                  <div>
                    <div className="font-medium text-gray-900 dark:text-white">{item.class}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">
                      {item.present}/{item.total} students
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold text-gray-900 dark:text-white">{item.percentage}%</div>
                    <div className="w-20 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${item.percentage}%` }}></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Attendance Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { date: "2024-01-15", present: 245, absent: 15, late: 8 },
                { date: "2024-01-14", present: 252, absent: 12, late: 4 },
                { date: "2024-01-13", present: 248, absent: 18, late: 2 },
                { date: "2024-01-12", present: 255, absent: 10, late: 3 },
              ].map((item) => (
                <div
                  key={item.date}
                  className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
                >
                  <div className="font-medium text-gray-900 dark:text-white">
                    {format(new Date(item.date), "MMM dd, yyyy")}
                  </div>
                  <div className="flex space-x-4 text-sm">
                    <span className="text-green-600">
                      <CheckCircle className="w-4 h-4 inline mr-1" />
                      {item.present}
                    </span>
                    <span className="text-red-600">
                      <XCircle className="w-4 h-4 inline mr-1" />
                      {item.absent}
                    </span>
                    <span className="text-yellow-600">
                      <AlertCircle className="w-4 h-4 inline mr-1" />
                      {item.late}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Low Attendance Alert */}
      <Card className="border-yellow-200 dark:border-yellow-800 bg-yellow-50 dark:bg-yellow-900/20">
        <CardHeader>
          <CardTitle className="text-base text-yellow-800 dark:text-yellow-200 flex items-center">
            <AlertCircle className="w-5 h-5 mr-2" />
            Low Attendance Alert
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <p className="text-sm text-yellow-700 dark:text-yellow-300">
              The following students have attendance below 75%:
            </p>
            <div className="flex flex-wrap gap-2">
              {["John Doe (65%)", "Jane Smith (70%)", "Mike Johnson (72%)"].map((student) => (
                <Badge key={student} variant="outline" className="text-yellow-700 border-yellow-300">
                  {student}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
