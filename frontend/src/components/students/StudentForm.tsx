"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";
import type { Student, StudentFormData } from "@/types";

const CLASS_OPTIONS = [
    "11th", "12th", "Dropper",
];

interface StudentFormProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (data: StudentFormData) => Promise<void>;
    student?: Student | null;
}

export default function StudentForm({
    open,
    onClose,
    onSubmit,
    student,
}: StudentFormProps) {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState<StudentFormData>({
        name: student?.name || "",
        fatherName: student?.fatherName || "",
        phone: student?.phone || "",
        className: student?.className || "",
        admissionDate: student?.admissionDate
            ? new Date(student.admissionDate).toISOString().split("T")[0]
            : new Date().toISOString().split("T")[0],
        totalFee: student?.totalFee || 0,
        paidAmount: student?.paidAmount || 0,
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await onSubmit(formData);
            onClose();
        } catch {
            // Error is handled by the parent
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
                <DialogHeader>
                    <DialogTitle>
                        {student ? "Edit Student" : "Add New Student"}
                    </DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="name">Student Name *</Label>
                            <Input
                                id="name"
                                value={formData.name}
                                onChange={(e) =>
                                    setFormData({ ...formData, name: e.target.value })
                                }
                                placeholder="Enter student name"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="fatherName">Father&apos;s Name *</Label>
                            <Input
                                id="fatherName"
                                value={formData.fatherName}
                                onChange={(e) =>
                                    setFormData({ ...formData, fatherName: e.target.value })
                                }
                                placeholder="Enter father's name"
                                required
                            />
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="phone">Phone *</Label>
                            <Input
                                id="phone"
                                value={formData.phone}
                                onChange={(e) =>
                                    setFormData({ ...formData, phone: e.target.value })
                                }
                                placeholder="Enter phone number"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="className">Class *</Label>
                            <Select
                                value={formData.className}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, className: value })
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select class" />
                                </SelectTrigger>
                                <SelectContent>
                                    {CLASS_OPTIONS.map((cls) => (
                                        <SelectItem key={cls} value={cls}>
                                            {cls}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="admissionDate">Admission Date</Label>
                            <Input
                                id="admissionDate"
                                type="date"
                                value={formData.admissionDate}
                                onChange={(e) =>
                                    setFormData({ ...formData, admissionDate: e.target.value })
                                }
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="totalFee">Total Fee (₹) *</Label>
                            <Input
                                id="totalFee"
                                type="number"
                                value={formData.totalFee}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        totalFee: parseFloat(e.target.value) || 0,
                                    })
                                }
                                placeholder="Enter total fee"
                                min={0}
                                required
                            />
                        </div>
                    </div>

                    {!student && (
                        <div className="space-y-2">
                            <Label htmlFor="paidAmount">Initial Amount Paid (₹)</Label>
                            <Input
                                id="paidAmount"
                                type="number"
                                value={formData.paidAmount }
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        paidAmount: parseFloat(e.target.value) ,
                                    })
                                }
                                placeholder="Enter initial payment"
                                min={0}
                            />
                        </div>
                    )}

                    <div className="flex justify-end gap-2 pt-4">
                        <Button type="button" variant="outline" onClick={onClose}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={loading}>
                            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            {student ? "Update Student" : "Add Student"}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
