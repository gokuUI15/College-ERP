"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import {
  Search,
  Plus,
  Edit,
  Download,
  Users,
  GraduationCap,
  BookOpen,
  TrendingUp,
  Award,
  FileText,
  BarChart3,
} from "lucide-react"
import Link from "next/link"

// Mock data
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
]

const mockSubjects = [
  { id: "MATH", name: "Mathematics", teacher: "Sarah Johnson" },
  { id: "SCI", name: "Science", teacher: "Michael Davis" },
  { id: "ENG", name: "English", teacher: "Emily Wilson" },
  { id: "HIST", name: "History", teacher: "David Brown" },
]

const mockGrades = [
  {
    studentId: "STU001",
    subject: "MATH",
    assessments: [
      { type: "Quiz", name: "Algebra Quiz 1", score: 85, maxScore: 100, date: "2024-01-10" },
      { type: "Test", name: "Mid-term Exam", score: 92, maxScore: 100, date: "2024-01-15" },
      { type: "Assignment", name: "Problem Set 1", score: 88, maxScore: 100, date: "2024-01-08" },
    ],
  },
  {
    studentId: "STU001",
    subject: "SCI",
    assessments: [
      { type: "Lab", name: "Chemistry Lab 1", score: 90, maxScore: 100, date: "2024-01-12" },
      { type: "Test", name: "Physics Test", score: 87, maxScore: 100, date: "2024-01-14" },
    ],
  },
  {
    studentId: "STU002",
    subject: "MATH",
    assessments: [
      { type: "Quiz", name: "Algebra Quiz 1", score: 78, maxScore: 100, date: "2024-01-10" },
      { type: "Test", name: "Mid-term Exam", score: 85, maxScore: 100, date: "2024-01-15" },
    ],
  },
]

export default function GradesPage() {
  const [selectedGrade, setSelectedGrade] = useState("10")
  const [selectedSection, setSelectedSection] = useState("A")
  const [selectedSubject, setSelectedSubject] = useState("MATH")
  const [searchTerm, setSearchTerm] = useState("")
  const [activeTab, setActiveTab] = useState("grades")
  const [isAddGradeDialogOpen, setIsAddGradeDialogOpen] = useState(false)

  const filteredStudents = mockStudents.filter(
    (student) =>
      student.grade === selectedGrade &&
      student.section === selectedSection &&
      (student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.rollNumber.includes(searchTerm)),
  )

  const getStudentGrades = (studentId: string, subjectId: string) => {
    return mockGrades.filter((grade) => grade.studentId === studentId && grade.subject === subjectId)
  }

  const calculateAverage = (studentId: string, subjectId: string) => {
    const grades = getStudentGrades(studentId, subjectId)
    if (grades.length === 0) return 0

    const totalScore = grades.reduce((sum, grade) => {
      return (
        sum +
        grade.assessments.reduce((assessmentSum, assessment) => {
          return assessmentSum + (assessment.score / assessment.maxScore) * 100
        }, 0)
      )
    }, 0)

    const totalAssessments = grades.reduce((sum, grade) => sum + grade.assessments.length, 0)
    return totalAssessments > 0 ? Math.round(totalScore / totalAssessments) : 0
  }

  const getGradeColor = (percentage: number) => {
    if (percentage >= 90) return "text-green-600 dark:text-green-400"
    if (percentage >= 80) return "text-blue-600 dark:text-blue-400"
    if (percentage >= 70) return "text-yellow-600 dark:text-yellow-400"
    if (percentage >= 60) return "text-orange-600 dark:text-orange-400"
    return "text-red-600 dark:text-red-400"
  }

  const getLetterGrade = (percentage: number) => {
    if (percentage >= 90) return "A"
    if (percentage >= 80) return "B"
    if (percentage >= 70) return "C"
    if (percentage >= 60) return "D"
    return "F"
  }

  const getClassStats = () => {
    const totalStudents = filteredStudents.length
    const subjectAverages = mockSubjects.map((subject) => {
      const averages = filteredStudents.map((student) => calculateAverage(student.id, subject.id))
      const classAverage = averages.reduce((sum, avg) => sum + avg, 0) / totalStudents || 0
      return { subject: subject.name, average: Math.round(classAverage) }
    })

    return { totalStudents, subjectAverages }
  }

  const stats = getClassStats()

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
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">Grades Management</h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-blue-200 dark:border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">Total Students</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats.totalStudents}</div>
              <p className="text-xs text-blue-600 dark:text-blue-400">In selected class</p>
            </CardContent>
          </Card>

          <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-blue-200 dark:border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">Class Average</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                {Math.round(
                  stats.subjectAverages.reduce((sum, s) => sum + s.average, 0) / stats.subjectAverages.length,
                ) || 0}
                %
              </div>
              <p className="text-xs text-green-600 dark:text-green-400">Across all subjects</p>
            </CardContent>
          </Card>

          <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-blue-200 dark:border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">Top Performers</CardTitle>
              <Award className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">3</div>
              <p className="text-xs text-yellow-600 dark:text-yellow-400">Above 90% average</p>
            </CardContent>
          </Card>

          <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-blue-200 dark:border-gray-700">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-300">Subjects</CardTitle>
              <BookOpen className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{mockSubjects.length}</div>
              <p className="text-xs text-purple-600 dark:text-purple-400">Active subjects</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Card className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border-blue-200 dark:border-gray-700">
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
              <div>
                <CardTitle className="text-gray-900 dark:text-white">Academic Performance</CardTitle>
                <CardDescription>Manage student grades and assessments</CardDescription>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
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

                  <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {mockSubjects.map((subject) => (
                        <SelectItem key={subject.id} value={subject.id}>
                          {subject.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>

                  <Dialog open={isAddGradeDialogOpen} onOpenChange={setIsAddGradeDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Grade
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                      <DialogHeader>
                        <DialogTitle>Add New Grade</DialogTitle>
                        <DialogDescription>Enter assessment details and scores</DialogDescription>
                      </DialogHeader>
                      <AddGradeForm onSubmit={() => setIsAddGradeDialogOpen(false)} />
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="grades">Student Grades</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
                <TabsTrigger value="reports">Report Cards</TabsTrigger>
              </TabsList>

              <TabsContent value="grades" className="space-y-4">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search students..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>

                {/* Grades Table */}
                <div className="rounded-md border border-gray-200 dark:border-gray-700">
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-gray-50 dark:bg-gray-800/50">
                        <TableHead>Student</TableHead>
                        <TableHead>Roll No.</TableHead>
                        <TableHead>Current Average</TableHead>
                        <TableHead>Letter Grade</TableHead>
                        <TableHead>Assessments</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredStudents.map((student) => {
                        const average = calculateAverage(student.id, selectedSubject)
                        const letterGrade = getLetterGrade(average)
                        const grades = getStudentGrades(student.id, selectedSubject)
                        const totalAssessments = grades.reduce((sum, grade) => sum + grade.assessments.length, 0)

                        return (
                          <TableRow key={student.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                            <TableCell>
                              <div className="flex items-center space-x-3">
                                <Avatar>
                                  <AvatarImage
                                    src={`/ceholder-svg-key-student-grade-height-32-width-32.jpg?key=student-grade&height=32&width=32&text=${student.firstName[0]}${student.lastName[0]}`}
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
                            <TableCell className="font-mono">{student.rollNumber}</TableCell>
                            <TableCell>
                              <div className="flex items-center space-x-2">
                                <span className={`font-semibold ${getGradeColor(average)}`}>{average}%</span>
                                <div className="w-16 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                  <div
                                    className="bg-blue-600 h-2 rounded-full transition-all"
                                    style={{ width: `${Math.min(average, 100)}%` }}
                                  ></div>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge
                                className={`${
                                  letterGrade === "A"
                                    ? "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
                                    : letterGrade === "B"
                                      ? "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400"
                                      : letterGrade === "C"
                                        ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400"
                                        : letterGrade === "D"
                                          ? "bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400"
                                          : "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400"
                                }`}
                              >
                                {letterGrade}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <span className="text-sm text-gray-600 dark:text-gray-300">
                                {totalAssessments} assessments
                              </span>
                            </TableCell>
                            <TableCell>
                              <div className="flex space-x-2">
                                <Button size="sm" variant="outline">
                                  <Edit className="w-4 h-4" />
                                </Button>
                                <Button size="sm" variant="outline">
                                  <FileText className="w-4 h-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        )
                      })}
                    </TableBody>
                  </Table>
                </div>
              </TabsContent>

              <TabsContent value="analytics" className="space-y-4">
                <GradeAnalytics stats={stats} />
              </TabsContent>

              <TabsContent value="reports" className="space-y-4">
                <ReportCards students={filteredStudents} />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// Add Grade Form Component
function AddGradeForm({ onSubmit }: { onSubmit: () => void }) {
  const [formData, setFormData] = useState({
    student: "",
    subject: "",
    assessmentType: "",
    assessmentName: "",
    score: "",
    maxScore: "100",
    date: new Date().toISOString().split("T")[0],
    comments: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would save to the database
    console.log("Adding grade:", formData)
    onSubmit()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="student">Student</Label>
          <Select value={formData.student} onValueChange={(value) => setFormData({ ...formData, student: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Select student" />
            </SelectTrigger>
            <SelectContent>
              {mockStudents.map((student) => (
                <SelectItem key={student.id} value={student.id}>
                  {student.firstName} {student.lastName}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="subject">Subject</Label>
          <Select value={formData.subject} onValueChange={(value) => setFormData({ ...formData, subject: value })}>
            <SelectTrigger>
              <SelectValue placeholder="Select subject" />
            </SelectTrigger>
            <SelectContent>
              {mockSubjects.map((subject) => (
                <SelectItem key={subject.id} value={subject.id}>
                  {subject.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="assessmentType">Assessment Type</Label>
          <Select
            value={formData.assessmentType}
            onValueChange={(value) => setFormData({ ...formData, assessmentType: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Quiz">Quiz</SelectItem>
              <SelectItem value="Test">Test</SelectItem>
              <SelectItem value="Assignment">Assignment</SelectItem>
              <SelectItem value="Project">Project</SelectItem>
              <SelectItem value="Lab">Lab Work</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="date">Date</Label>
          <Input
            id="date"
            type="date"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="assessmentName">Assessment Name</Label>
        <Input
          id="assessmentName"
          value={formData.assessmentName}
          onChange={(e) => setFormData({ ...formData, assessmentName: e.target.value })}
          placeholder="e.g., Mid-term Exam, Chapter 5 Quiz"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="score">Score</Label>
          <Input
            id="score"
            type="number"
            value={formData.score}
            onChange={(e) => setFormData({ ...formData, score: e.target.value })}
            placeholder="85"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="maxScore">Max Score</Label>
          <Input
            id="maxScore"
            type="number"
            value={formData.maxScore}
            onChange={(e) => setFormData({ ...formData, maxScore: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="comments">Comments (Optional)</Label>
        <Textarea
          id="comments"
          value={formData.comments}
          onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
          placeholder="Additional feedback or notes"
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
          Add Grade
        </Button>
      </div>
    </form>
  )
}

// Grade Analytics Component
function GradeAnalytics({ stats }: { stats: any }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center">
              <BarChart3 className="w-5 h-5 mr-2" />
              Subject Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats.subjectAverages.map((item: any, index: number) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{item.subject}</span>
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">{item.average}%</span>
                  </div>
                  <Progress value={item.average} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Grade Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { grade: "A (90-100%)", count: 3, color: "bg-green-500" },
                { grade: "B (80-89%)", count: 5, color: "bg-blue-500" },
                { grade: "C (70-79%)", count: 2, color: "bg-yellow-500" },
                { grade: "D (60-69%)", count: 1, color: "bg-orange-500" },
                { grade: "F (Below 60%)", count: 0, color: "bg-red-500" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-4 h-4 rounded ${item.color}`}></div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{item.grade}</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">{item.count} students</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Performance Trends</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            <BarChart3 className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>Performance trend charts would be displayed here</p>
            <p className="text-sm">Integration with charting library needed</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Report Cards Component
function ReportCards({ students }: { students: any[] }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Student Report Cards</h3>
        <Button className="bg-gradient-to-r from-blue-600 to-indigo-600">
          <Download className="w-4 h-4 mr-2" />
          Generate All Reports
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {students.map((student) => (
          <Card key={student.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-3">
                <Avatar>
                  <AvatarImage
                    src={`/ceholder-svg-key-report-card-height-40-width-40-tex.jpg?key=report-card&height=40&width=40&text=${student.firstName[0]}${student.lastName[0]}`}
                  />
                  <AvatarFallback>
                    {student.firstName[0]}
                    {student.lastName[0]}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    {student.firstName} {student.lastName}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Grade {student.grade}-{student.section} • Roll: {student.rollNumber}
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {mockSubjects.map((subject) => {
                const average = Math.floor(Math.random() * 30) + 70 // Mock average
                const letterGrade = average >= 90 ? "A" : average >= 80 ? "B" : average >= 70 ? "C" : "D"
                return (
                  <div key={subject.id} className="flex items-center justify-between">
                    <span className="text-sm text-gray-700 dark:text-gray-300">{subject.name}</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{average}%</span>
                      <Badge
                        variant="outline"
                        className={`text-xs ${
                          letterGrade === "A"
                            ? "border-green-300 text-green-700"
                            : letterGrade === "B"
                              ? "border-blue-300 text-blue-700"
                              : "border-yellow-300 text-yellow-700"
                        }`}
                      >
                        {letterGrade}
                      </Badge>
                    </div>
                  </div>
                )
              })}
              <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-900 dark:text-white">Overall Average</span>
                  <span className="font-bold text-blue-600 dark:text-blue-400">
                    {Math.floor(Math.random() * 20) + 75}%
                  </span>
                </div>
              </div>
              <Button variant="outline" size="sm" className="w-full mt-3 bg-transparent">
                <FileText className="w-4 h-4 mr-2" />
                Generate Report
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
