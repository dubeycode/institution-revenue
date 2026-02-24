"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/layout/DashboardLayout";
import PaymentForm from "@/components/payments/PaymentForm";
import { studentService } from "@/services/studentService";
import { paymentService } from "@/services/paymentService";
import type { Student, Payment, PaymentFormData } from "@/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    ArrowLeft,
    Plus,
    Phone,
    User,
    Calendar,
    IndianRupee,
    Loader2,
    AlertCircle,
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { format } from "date-fns";

export default function StudentDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = use(params);
    const router = useRouter();
    const [student, setStudent] = useState<Student | null>(null);
    const [payments, setPayments] = useState<Payment[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showPaymentForm, setShowPaymentForm] = useState(false);

    useEffect(() => {
        fetchStudent();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    const fetchStudent = async () => {
        try {
            setLoading(true);
            const data = await studentService.getById(id);
            setStudent(data);
            setPayments(data.payments || []);
        } catch {
            setError("Failed to load student details");
        } finally {
            setLoading(false);
        }
    };

    const handleAddPayment = async (data: PaymentFormData) => {
        await paymentService.addPayment(data);
        toast.success("Payment recorded successfully");
        fetchStudent();
    };

    if (loading) {
        return (
            <DashboardLayout>
                <div className="flex h-96 items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
            </DashboardLayout>
        );
    }

    if (error || !student) {
        return (
            <DashboardLayout>
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error || "Student not found"}</AlertDescription>
                </Alert>
            </DashboardLayout>
        );
    }

    const progressPercent = student.totalFee > 0
        ? Math.round((student.paidAmount / student.totalFee) * 100)
        : 0;

    return (
        <DashboardLayout>
            <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" onClick={() => router.back()}>
                        <ArrowLeft className="h-5 w-5" />
                    </Button>
                    <div className="flex-1">
                        <h2 className="text-2xl font-bold tracking-tight">
                            {student.name}
                        </h2>
                        <p className="text-muted-foreground">Student Details</p>
                    </div>
                    <Badge
                        variant={student.status === "Paid" ? "default" : "destructive"}
                        className="text-sm px-3 py-1"
                    >
                        {student.status}
                    </Badge>
                </div>

                {/* Student Info */}
                <div className="grid gap-6 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Personal Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-3">
                                <User className="h-4 w-4 text-muted-foreground" />
                                <div>
                                    <p className="text-sm text-muted-foreground">Father&apos;s Name</p>
                                    <p className="font-medium">{student.fatherName}</p>
                                </div>
                            </div>
                            <Separator />
                            <div className="flex items-center gap-3">
                                <Phone className="h-4 w-4 text-muted-foreground" />
                                <div>
                                    <p className="text-sm text-muted-foreground">Phone</p>
                                    <p className="font-medium">{student.phone}</p>
                                </div>
                            </div>
                            <Separator />
                            <div className="flex items-center gap-3">
                                <Calendar className="h-4 w-4 text-muted-foreground" />
                                <div>
                                    <p className="text-sm text-muted-foreground">
                                        Admission Date
                                    </p>
                                    <p className="font-medium">
                                        {format(new Date(student.admissionDate), "dd MMMM yyyy")}
                                    </p>
                                </div>
                            </div>
                            <Separator />
                            <div>
                                <p className="text-sm text-muted-foreground">Class</p>
                                <Badge variant="outline" className="mt-1">
                                    {student.className}
                                </Badge>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Fee Summary</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-3 gap-4">
                                <div className="text-center">
                                    <p className="text-sm text-muted-foreground">Total Fee</p>
                                    <p className="text-xl font-bold">
                                        ₹{student.totalFee.toLocaleString()}
                                    </p>
                                </div>
                                <div className="text-center">
                                    <p className="text-sm text-muted-foreground">Paid</p>
                                    <p className="text-xl font-bold text-green-600 dark:text-green-400">
                                        ₹{student.paidAmount.toLocaleString()}
                                    </p>
                                </div>
                                <div className="text-center">
                                    <p className="text-sm text-muted-foreground">Remaining</p>
                                    <p className="text-xl font-bold text-orange-600 dark:text-orange-400">
                                        ₹{student.remainingAmount.toLocaleString()}
                                    </p>
                                </div>
                            </div>

                            <Separator />

                            {/* Progress Bar */}
                            <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-muted-foreground">Payment Progress</span>
                                    <span className="font-medium">{progressPercent}%</span>
                                </div>
                                <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
                                    <div
                                        className="h-full rounded-full bg-gradient-to-r from-primary to-primary/70 transition-all duration-500"
                                        style={{ width: `${progressPercent}%` }}
                                    />
                                </div>
                            </div>

                            <Separator />

                            {student.remainingAmount > 0 && (
                                <Button
                                    className="w-full"
                                    onClick={() => setShowPaymentForm(true)}
                                >
                                    <Plus className="mr-2 h-4 w-4" />
                                    Add Payment
                                </Button>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Payment History */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-base">Payment History</CardTitle>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <IndianRupee className="h-4 w-4" />
                            {payments.length} payment{payments.length !== 1 ? "s" : ""}
                        </div>
                    </CardHeader>
                    <CardContent>
                        {payments.length === 0 ? (
                            <div className="flex h-32 items-center justify-center text-muted-foreground">
                                No payments recorded yet
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>#</TableHead>
                                            <TableHead>Date</TableHead>
                                            <TableHead>Amount</TableHead>
                                            <TableHead>Method</TableHead>
                                            <TableHead>Note</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {payments.map((payment, index) => (
                                            <TableRow key={payment._id}>
                                                <TableCell className="text-muted-foreground">
                                                    {index + 1}
                                                </TableCell>
                                                <TableCell>
                                                    {format(
                                                        new Date(payment.paymentDate),
                                                        "dd MMM yyyy"
                                                    )}
                                                </TableCell>
                                                <TableCell className="font-medium text-green-600 dark:text-green-400">
                                                    ₹{payment.amount.toLocaleString()}
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant="outline">{payment.paymentMethod}</Badge>
                                                </TableCell>
                                                <TableCell className="text-muted-foreground">
                                                    {payment.note || "—"}
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Add Payment Form */}
            {showPaymentForm && (
                <PaymentForm
                    open={showPaymentForm}
                    onClose={() => setShowPaymentForm(false)}
                    onSubmit={handleAddPayment}
                    studentId={student._id}
                    maxAmount={student.remainingAmount}
                />
            )}
        </DashboardLayout>
    );
}
