"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import DashboardLayout from "@/components/layout/DashboardLayout";
import StudentForm from "@/components/students/StudentForm";
import { studentService } from "@/services/studentService";
import type { Student, StudentFormData } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Plus,
    Search,
    MoreHorizontal,
    Eye,
    Pencil,
    Trash2,
    Download,
    Loader2,
    ChevronLeft,
    ChevronRight,
    AlertCircle,
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { toast } from "sonner";
import { format } from "date-fns";

const CLASS_OPTIONS = ["6th", "7th", "8th", "9th", "10th", "11th", "12th", "Dropper"];

export default function StudentsPage() {
    const [students, setStudents] = useState<Student[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [total, setTotal] = useState(0);
    const [search, setSearch] = useState("");
    const [classFilter, setClassFilter] = useState("");
    const [statusFilter, setStatusFilter] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editStudent, setEditStudent] = useState<Student | null>(null);
    const [deleteId, setDeleteId] = useState<string | null>(null);

    const fetchStudents = useCallback(async () => {
        try {
            setLoading(true);
            const result = await studentService.getAll({
                page,
                limit: 10,
                search,
                className: classFilter === "all" ? "" : classFilter,
                status: statusFilter === "all" ? "" : statusFilter,
            });
            setStudents(result.data);
            setTotalPages(result.pagination.pages);
            setTotal(result.pagination.total);
        } catch {
            setError("Failed to load students");
        } finally {
            setLoading(false);
        }
    }, [page, search, classFilter, statusFilter]);

    useEffect(() => {
        fetchStudents();
    }, [fetchStudents]);

    useEffect(() => {
        setPage(1);
    }, [search, classFilter, statusFilter]);

    const handleCreate = async (data: StudentFormData) => {
        try {
            await studentService.create(data);
            toast.success("Student added successfully");
            fetchStudents();
        } catch (err: unknown) {
            const error = err as { response?: { data?: { message?: string; errors?: string[] } } };
            const msg = error.response?.data?.errors?.join(", ") || error.response?.data?.message || "Failed to add student";
            toast.error(msg);
            throw err;
        }
    };

    const handleUpdate = async (data: StudentFormData) => {
        if (!editStudent) return;
        try {
            await studentService.update(editStudent._id, data);
            toast.success("Student updated successfully");
            setEditStudent(null);
            fetchStudents();
        } catch (err: unknown) {
            const error = err as { response?: { data?: { message?: string; errors?: string[] } } };
            const msg = error.response?.data?.errors?.join(", ") || error.response?.data?.message || "Failed to update student";
            toast.error(msg);
            throw err;
        }
    };

    const handleDelete = async () => {
        if (!deleteId) return;
        try {
            await studentService.delete(deleteId);
            toast.success("Student deleted successfully");
            setDeleteId(null);
            fetchStudents();
        } catch {
            toast.error("Failed to delete student");
        }
    };

    const exportCSV = () => {
        const headers = [
            "Name",
            "Father's Name",
            "Phone",
            "Class",
            "Admission Date",
            "Total Fee",
            "Paid",
            "Remaining",
            "Status",
        ];
        const rows = students.map((s) => [
            s.name,
            s.fatherName,
            s.phone,
            s.className,
            format(new Date(s.admissionDate), "dd/MM/yyyy"),
            s.totalFee,
            s.paidAmount,
            s.remainingAmount,
            s.status,
        ]);
        const csv = [headers, ...rows].map((row) => row.join(",")).join("\n");
        const blob = new Blob([csv], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `students_${format(new Date(), "yyyy-MM-dd")}.csv`;
        a.click();
        URL.revokeObjectURL(url);
        toast.success("CSV exported successfully");
    };

    return (
        <DashboardLayout>
            <div className="space-y-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight">Students</h2>
                        <p className="text-muted-foreground">
                            Manage your students ({total} total)
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <Button variant="outline" onClick={exportCSV}>
                            <Download className="mr-2 h-4 w-4" />
                            Export CSV
                        </Button>
                        <Button onClick={() => setShowForm(true)}>
                            <Plus className="mr-2 h-4 w-4" />
                            Add Student
                        </Button>
                    </div>
                </div>

                {/* Filters */}
                <Card>
                    <CardContent className="p-4">
                        <div className="flex flex-col gap-3 sm:flex-row">
                            <div className="relative flex-1">
                                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    placeholder="Search by name..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="pl-9"
                                />
                            </div>
                            <Select value={classFilter} onValueChange={setClassFilter}>
                                <SelectTrigger className="w-full sm:w-40">
                                    <SelectValue placeholder="All Classes" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Classes</SelectItem>
                                    {CLASS_OPTIONS.map((cls) => (
                                        <SelectItem key={cls} value={cls}>
                                            {cls}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                            <Select value={statusFilter} onValueChange={setStatusFilter}>
                                <SelectTrigger className="w-full sm:w-40">
                                    <SelectValue placeholder="All Status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Status</SelectItem>
                                    <SelectItem value="Paid">Paid</SelectItem>
                                    <SelectItem value="Pending">Pending</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </CardContent>
                </Card>

                {/* Error */}
                {error && (
                    <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{error}</AlertDescription>
                    </Alert>
                )}

                {/* Table */}
                <Card>
                    <CardContent className="p-0">
                        {loading ? (
                            <div className="flex h-64 items-center justify-center">
                                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                            </div>
                        ) : students.length === 0 ? (
                            <div className="flex h-64 flex-col items-center justify-center text-muted-foreground">
                                <p className="text-lg font-medium">No students found</p>
                                <p className="text-sm">Try adjusting your search or filters</p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Name</TableHead>
                                            <TableHead className="hidden md:table-cell">
                                                Father&apos;s Name
                                            </TableHead>
                                            <TableHead>Class</TableHead>
                                            <TableHead className="hidden sm:table-cell">
                                                Phone
                                            </TableHead>
                                            <TableHead>Total Fee</TableHead>
                                            <TableHead>Paid</TableHead>
                                            <TableHead className="hidden lg:table-cell">
                                                Remaining
                                            </TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead className="w-10"></TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {students.map((student) => (
                                            <TableRow key={student._id}>
                                                <TableCell className="font-medium">
                                                    <Link
                                                        href={`/students/${student._id}`}
                                                        className="hover:underline"
                                                    >
                                                        {student.name}
                                                    </Link>
                                                </TableCell>
                                                <TableCell className="hidden md:table-cell text-muted-foreground">
                                                    {student.fatherName}
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant="outline">{student.className}</Badge>
                                                </TableCell>
                                                <TableCell className="hidden sm:table-cell text-muted-foreground">
                                                    {student.phone}
                                                </TableCell>
                                                <TableCell>
                                                    ₹{student.totalFee.toLocaleString()}
                                                </TableCell>
                                                <TableCell className="text-green-600 dark:text-green-400">
                                                    ₹{student.paidAmount.toLocaleString()}
                                                </TableCell>
                                                <TableCell className="hidden lg:table-cell text-orange-600 dark:text-orange-400">
                                                    ₹{student.remainingAmount.toLocaleString()}
                                                </TableCell>
                                                <TableCell>
                                                    <Badge
                                                        variant={
                                                            student.status === "Paid"
                                                                ? "default"
                                                                : "destructive"
                                                        }
                                                        className="text-xs"
                                                    >
                                                        {student.status}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild>
                                                            <Button variant="ghost" size="icon">
                                                                <MoreHorizontal className="h-4 w-4" />
                                                            </Button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent align="end">
                                                            <DropdownMenuItem asChild>
                                                                <Link href={`/students/${student._id}`}>
                                                                    <Eye className="mr-2 h-4 w-4" />
                                                                    View Details
                                                                </Link>
                                                            </DropdownMenuItem>
                                                            <DropdownMenuItem
                                                                onClick={() => setEditStudent(student)}
                                                            >
                                                                <Pencil className="mr-2 h-4 w-4" />
                                                                Edit
                                                            </DropdownMenuItem>
                                                            <DropdownMenuItem
                                                                onClick={() => setDeleteId(student._id)}
                                                                className="text-destructive"
                                                            >
                                                                <Trash2 className="mr-2 h-4 w-4" />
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
                        )}

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <div className="flex items-center justify-between border-t px-4 py-3">
                                <p className="text-sm text-muted-foreground">
                                    Page {page} of {totalPages}
                                </p>
                                <div className="flex gap-2">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                                        disabled={page === 1}
                                    >
                                        <ChevronLeft className="h-4 w-4" />
                                        Previous
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                                        disabled={page === totalPages}
                                    >
                                        Next
                                        <ChevronRight className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Add Student Form */}
            {showForm && (
                <StudentForm
                    open={showForm}
                    onClose={() => setShowForm(false)}
                    onSubmit={handleCreate}
                />
            )}

            {/* Edit Student Form */}
            {editStudent && (
                <StudentForm
                    open={!!editStudent}
                    onClose={() => setEditStudent(null)}
                    onSubmit={handleUpdate}
                    student={editStudent}
                />
            )}

            {/* Delete Confirmation */}
            <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This will permanently delete this student and all their payment
                            records. This action cannot be undone.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleDelete}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                        >
                            Delete
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </DashboardLayout>
    );
}
