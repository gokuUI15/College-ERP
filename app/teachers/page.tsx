"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Search,
  Plus,
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  Download,
  Users,
  GraduationCap,
  BookOpen,
  Calendar,
  Clock,
} from "lucide-react"
import Link from "next/link"

// Mock teacher data
const mockTeachers = [
  {
    id: "TCH001",
    firstName: "Sarah",
    lastName: "Johnson",
    email: "sarah.johnson@school.edu",
    phone: "+1 (555) 123-4567",
    department: "Mathematics",
    subjects: ["Algebra", "Calculus", "Statistics"],
    status: "active",
    hireDate: "2020-08-15",
    qualification: "M.Sc Mathematics",
    experience: "8 years",
    address: "123 Teacher Lane, City, State 12345",
    emergencyContact: "John Johnson - +1 (555) 123-4568",
    salary: "$65,000",
    classes: ["10-A", "11-B", "12-A"],
    schedule: {
      monday: ["9:00-10:00 (10-A)", "11:00-12:00 (11-B)"],
      tuesday: ["10:00-11:00 (12-A)", "2:00-3:00 (10-A)"],
      wednesday: ["9:00-10:00 (11-B)", "1:00-2:00 (12-A)"],
      thursday: ["10:00-11:00 (10-A)", "3:00-4:00 (11-B)"],
      friday: ["9:00-10:00 (12-A)", "11:00-12:00 (10-A)"],
    },
  },
  {
    id: "TCH002",
    firstName: "Michael",
    lastName: "Davis",
    email: "michael.davis@school.edu",
    phone: "+1 (555) 234-5678",
    department: "Science",
    subjects: ["Physics", "Chemistry"],
    status: "active",
    hireDate: "2019-09-01",
    qualification: "Ph.D Physics",
    experience: "12 years",
    address: "456 Science Ave, City, State 12345",
    emergencyContact: "Lisa Davis - +1 (555) 234-5679",
    salary: "$72,000",
    classes: ["11-A", "12-B"],
    schedule: {
      monday: ["8:00-9:00 (11-A)", "2:00-3:00 (12-B)"],
      tuesday: ["9:00-10:00 (11-A)", "1:00-2:00 (12-B)"],
      wednesday: ["10:00-11:00 (11-A)", "3:00-4:00 (12-B)"],
      thursday: ["8:00-9:00 (12-B)", "11:00-12:00 (11-A)"],
      friday: ["9:00-10:00 (12-B)", "2:00-3:00 (11-A)"],
    },
  },
  {
    id: "TCH003",
    firstName: "Emily",
    lastName: "Wilson",
    email: "emily.wilson@school.edu",
    phone: "+1 (555) 345-6789",
    department: "English",
    subjects: ["Literature", "Creative Writing"],
    status: "active",
    hireDate: "2021-01-10",
    qualification: "M.A English Literature",
    experience: "5 years",
    address: "789 Literary St, City, State 12345",
    emergencyContact: "Robert Wilson - +1 (555) 345-6790",
    salary: "$58,000",
    classes: ["9-A", "10-B"],
    schedule: {
      monday: ["10:00-11:00 (9-A)", "1:00-2:00 (10-B)"],
      tuesday: ["11:00-12:00 (9-A)", "3:00-4:00 (10-B)"],
      wednesday: ["9:00-10:00 (9-A)", "2:00-3:00 (10-B)"],
      thursday: ["1:00-2:00 (9-A)", "10:00-11:00 (10-B)"],
      friday: ["11:00-12:00 (10-B)", "3:00-4:00 (9-A)"],
    },
  },
  {
    id: "TCH004",
    firstName: "David",
    lastName: "Brown",
    email: "david.brown@school.edu",
    phone: "+1 (555) 456-7890",
    department: "History",
    subjects: ["World History", "Geography"],
    status: "on-leave",
    hireDate: "2018-03-20",
    qualification: "M.A History",
    experience: "10 years",
    address: "321 History Blvd, City, State 12345",
    emergencyContact: "Jennifer Brown - +1 (555) 456-7891",
    salary: "$62,000",
    classes: ["9-B", "11-C"],
    schedule: {
      monday: [],
      tuesday: [],
      wednesday: [],
      thursday: [],
      friday: [],
    },
  },
]

export default function TeachersPage() {
  const [teachers, setTeachers] = useState(mockTeachers)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterDepartment, setFilterDepartment] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [selectedTeacher, setSelectedTeacher] = useState<any>(null)
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false)

  // Filter teachers based on search and filters
  const filteredTeachers = teachers.filter((teacher) => {
    const matchesSearch =
      teacher.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.department.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesDepartment = filterDepartment === "all" || teacher.department === filterDepartment
    const matchesStatus = filterStatus === "all" || teacher.status === filterStatus

    return matchesSearch && matchesDepartment && matchesStatus
  })

  const handleAddTeacher = (formData: any) => {
    const newTeacher = {
      ...formData,
      id: `TCH${String(teachers.length + 1).padStart(3, "0")}`,
      hireDate: new Date().toISOString().split("T")[0],
      schedule: {
        monday: [],
        tuesday: [],
        wednesday: [],
        thursday: [],
        friday: [],
      },
    }
    setTeachers([...teachers, newTeacher])
    setIsAddDialogOpen(false)
  }

  const handleDeleteTeacher = (teacherId: string) => {
    if (confirm("Are you sure you want to delete this teacher?")) {
      setTeachers(teachers.filter((t) => t.id !== teacherId))
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">Active</Badge>
      case "on-leave":
        return (
          <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400">On Leave</Badge>
        )
      default:
        return (
          <Badge variant="secondary" className="bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300">
            Inactive
          </Badge>
        )
    }
  }

  const getDepartments = () => {
    const departments = [...new Set(teachers.map((t) => t.department))]
    return departments
  }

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
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">Teacher Management</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-blue-200 dark:border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">Total Teachers</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{teachers.length}</div>
              <p className="text-xs text-blue-600 dark:text-blue-400">
                {teachers.filter((t) => t.status === "active").length} active
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-blue-200 dark:border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">Departments</CardTitle>
              <BookOpen className="h-4 w-4 text-indigo-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{getDepartments().length}</div>
              <p className="text-xs text-indigo-600 dark:text-indigo-400">Active departments</p>
            </CardContent>
          </Card>

          <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-blue-200 dark:border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">On Leave</CardTitle>
              <Calendar className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {teachers.filter((t) => t.status === "on-leave").length}
              </div>
              <p className="text-xs text-yellow-600 dark:text-yellow-400">Currently unavailable</p>
            </CardContent>
          </Card>

          <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-blue-200 dark:border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">Avg Experience</CardTitle>
              <Clock className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">8.8</div>
              <p className="text-xs text-purple-600 dark:text-purple-400">years average</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-blue-200 dark:border-gray-700">
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
              <div>
                <CardTitle className="text-gray-900 dark:text-white">Teachers Directory</CardTitle>
                <CardDescription>Manage and view all teacher records</CardDescription>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search teachers..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-full sm:w-64"
                  />
                </div>

                {/* Filters */}
                <div className="flex gap-2">
                  <Select value={filterDepartment} onValueChange={setFilterDepartment}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Department" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Departments</SelectItem>
                      {getDepartments().map((dept) => (
                        <SelectItem key={dept} value={dept}>
                          {dept}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="on-leave">On Leave</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>

                  <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Teacher
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>Add New Teacher</DialogTitle>
                        <DialogDescription>Enter the teacher's information to create a new record.</DialogDescription>
                      </DialogHeader>
                      <AddTeacherForm onSubmit={handleAddTeacher} />
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <div className="rounded-md border border-gray-200 dark:border-gray-700">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50 dark:bg-gray-800/50">
                    <TableHead>Teacher</TableHead>
                    <TableHead>ID</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Subjects</TableHead>
                    <TableHead>Experience</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTeachers.map((teacher) => (
                    <TableRow key={teacher.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <Avatar>
                            <AvatarImage
                              src={`/ceholder-svg-key-teacher-height-32-width-32-text-.jpg?key=teacher&height=32&width=32&text=${teacher.firstName[0]}${teacher.lastName[0]}`}
                            />
                            <AvatarFallback>
                              {teacher.firstName[0]}
                              {teacher.lastName[0]}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium text-gray-900 dark:text-white">
                              {teacher.firstName} {teacher.lastName}
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">{teacher.email}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-sm">{teacher.id}</TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className="bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-300"
                        >
                          {teacher.department}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {teacher.subjects.slice(0, 2).map((subject, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {subject}
                            </Badge>
                          ))}
                          {teacher.subjects.length > 2 && (
                            <Badge variant="secondary" className="text-xs">
                              +{teacher.subjects.length - 2}
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-gray-600 dark:text-gray-300">{teacher.experience}</TableCell>
                      <TableCell>{getStatusBadge(teacher.status)}</TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem
                              onClick={() => {
                                setSelectedTeacher(teacher)
                                setIsViewDialogOpen(true)
                              }}
                            >
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="h-4 w-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Calendar className="h-4 w-4 mr-2" />
                              View Schedule
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              className="text-red-600 dark:text-red-400"
                              onClick={() => handleDeleteTeacher(teacher.id)}
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {filteredTeachers.length === 0 && (
              <div className="text-center py-8">
                <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400">No teachers found matching your criteria.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Teacher Details Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Teacher Details</DialogTitle>
            <DialogDescription>
              Complete information for {selectedTeacher?.firstName} {selectedTeacher?.lastName}
            </DialogDescription>
          </DialogHeader>
          {selectedTeacher && <TeacherDetailsView teacher={selectedTeacher} />}
        </DialogContent>
      </Dialog>
    </div>
  )
}

// Add Teacher Form Component
function AddTeacherForm({ onSubmit }: { onSubmit: (data: any) => void }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    department: "",
    subjects: [] as string[],
    status: "active",
    qualification: "",
    experience: "",
    address: "",
    emergencyContact: "",
    salary: "",
    classes: [] as string[],
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const handleSubjectsChange = (value: string) => {
    const subjects = value
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s)
    setFormData((prev) => ({
    ...prev,
    subjects,  // update only subjects
  }));
  }

  const handleClassesChange = (value: string) => {
    const classes = value
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s)
    setFormData((prev) => ({
    ...prev,
    classes,  // update only subjects
  }));
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="firstName">First Name</Label>
          <Input
            id="firstName"
            value={formData.firstName}
            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName">Last Name</Label>
          <Input
            id="lastName"
            value={formData.lastName}
            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input
            id="phone"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="department">Department</Label>
          <Select
            value={formData.department}
            onValueChange={(value) => setFormData({ ...formData, department: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Mathematics">Mathematics</SelectItem>
              <SelectItem value="Science">Science</SelectItem>
              <SelectItem value="English">English</SelectItem>
              <SelectItem value="History">History</SelectItem>
              <SelectItem value="Physical Education">Physical Education</SelectItem>
              <SelectItem value="Arts">Arts</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="qualification">Qualification</Label>
          <Input
            id="qualification"
            value={formData.qualification}
            onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
            placeholder="e.g., M.Sc Mathematics"
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="experience">Experience</Label>
          <Input
            id="experience"
            value={formData.experience}
            onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
            placeholder="e.g., 5 years"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="salary">Salary</Label>
          <Input
            id="salary"
            value={formData.salary}
            onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
            placeholder="e.g., $60,000"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="subjects">Subjects (comma-separated)</Label>
        <Input
          id="subjects"
          value={formData.subjects.join(", ")}
          onChange={(e) => handleSubjectsChange(e.target.value)}
          placeholder="e.g., Algebra, Calculus, Statistics"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="classes">Classes (comma-separated)</Label>
        <Input
          id="classes"
          value={formData.classes.join(", ")}
          onChange={(e) => handleClassesChange(e.target.value)}
          placeholder="e.g., 10-A, 11-B, 12-A"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">Address</Label>
        <Textarea
          id="address"
          value={formData.address}
          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="emergencyContact">Emergency Contact</Label>
        <Input
          id="emergencyContact"
          value={formData.emergencyContact}
          onChange={(e) => setFormData({ ...formData, emergencyContact: e.target.value })}
          placeholder="Name - Phone"
          required
        />
      </div>

      <div className="flex justify-end space-x-2 pt-4">
        <Button type="button" variant="outline">
          Cancel
        </Button>
        <Button
          type="submit"
          className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
        >
          Add Teacher
        </Button>
      </div>
    </form>
  )
}

// Teacher Details View Component
function TeacherDetailsView({ teacher }: { teacher: any }) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">Active</Badge>
      case "on-leave":
        return (
          <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400">On Leave</Badge>
        )
      default:
        return (
          <Badge variant="secondary" className="bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300">
            Inactive
          </Badge>
        )
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Avatar className="h-16 w-16">
          <AvatarImage
            src={`/ceholder-svg-key-teacher-detail-height-64-width-64.jpg?key=teacher-detail&height=64&width=64&text=${teacher.firstName[0]}${teacher.lastName[0]}`}
          />
          <AvatarFallback className="text-lg">
            {teacher.firstName[0]}
            {teacher.lastName[0]}
          </AvatarFallback>
        </Avatar>
        <div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
            {teacher.firstName} {teacher.lastName}
          </h3>
          <p className="text-gray-600 dark:text-gray-300">
            {teacher.id} • {teacher.department}
          </p>
          {getStatusBadge(teacher.status)}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h4 className="font-semibold text-gray-900 dark:text-white">Personal Information</h4>
          <div className="space-y-2 text-sm">
            <div>
              <span className="font-medium">Email:</span> {teacher.email}
            </div>
            <div>
              <span className="font-medium">Phone:</span> {teacher.phone}
            </div>
            <div>
              <span className="font-medium">Address:</span> {teacher.address}
            </div>
            <div>
              <span className="font-medium">Emergency Contact:</span> {teacher.emergencyContact}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="font-semibold text-gray-900 dark:text-white">Professional Information</h4>
          <div className="space-y-2 text-sm">
            <div>
              <span className="font-medium">Department:</span> {teacher.department}
            </div>
            <div>
              <span className="font-medium">Qualification:</span> {teacher.qualification}
            </div>
            <div>
              <span className="font-medium">Experience:</span> {teacher.experience}
            </div>
            <div>
              <span className="font-medium">Hire Date:</span> {new Date(teacher.hireDate).toLocaleDateString()}
            </div>
            <div>
              <span className="font-medium">Salary:</span> {teacher.salary}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="font-semibold text-gray-900 dark:text-white">Subjects</h4>
          <div className="flex flex-wrap gap-2">
            {teacher.subjects.map((subject: string, index: number) => (
              <Badge
                key={index}
                variant="secondary"
                className="bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300"
              >
                {subject}
              </Badge>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="font-semibold text-gray-900 dark:text-white">Classes</h4>
          <div className="flex flex-wrap gap-2">
            {teacher.classes.map((cls: string, index: number) => (
              <Badge
                key={index}
                variant="outline"
                className="bg-indigo-50 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-300"
              >
                {cls}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="font-semibold text-gray-900 dark:text-white">Weekly Schedule</h4>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {Object.entries(teacher.schedule).map(([day, classes]) => (
            <Card key={day} className="bg-gray-50 dark:bg-gray-800/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium capitalize">{day}</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-1">
                  {(classes as string[]).length > 0 ? (
                    (classes as string[]).map((cls, index) => (
                      <div key={index} className="text-xs bg-white dark:bg-gray-700 p-2 rounded border">
                        {cls}
                      </div>
                    ))
                  ) : (
                    <div className="text-xs text-gray-500 dark:text-gray-400 italic">No classes</div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
