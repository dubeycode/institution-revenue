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
import type { PaymentFormData } from "@/types";

const PAYMENT_METHODS = ["Cash", "Online", "Cheque", "UPI"];

interface PaymentFormProps {
    open: boolean;
    onClose: () => void;
    onSubmit: (data: PaymentFormData) => Promise<void>;
    studentId: string;
    maxAmount: number;
}

export default function PaymentForm({
    open,
    onClose,
    onSubmit,
    studentId,
    maxAmount,
}: PaymentFormProps) {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState<PaymentFormData>({
        studentId,
        amount: 0,
        paymentDate: new Date().toISOString().split("T")[0],
        paymentMethod: "Cash",
        note: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.amount <= 0) return;
        if (formData.amount > maxAmount) return;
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
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Add Payment</DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="rounded-lg border bg-muted/50 p-3">
                        <p className="text-sm text-muted-foreground">
                            Maximum payable: <span className="font-semibold text-foreground">₹{maxAmount.toLocaleString()}</span>
                        </p>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="amount">Amount (₹) *</Label>
                        <Input
                            id="amount"
                            type="number"
                            value={formData.amount || ""}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    amount: parseFloat(e.target.value) || 0,
                                })
                            }
                            placeholder="Enter payment amount"
                            min={1}
                            max={maxAmount}
                            required
                        />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="paymentDate">Payment Date</Label>
                            <Input
                                id="paymentDate"
                                type="date"
                                value={formData.paymentDate}
                                onChange={(e) =>
                                    setFormData({ ...formData, paymentDate: e.target.value })
                                }
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="paymentMethod">Payment Method</Label>
                            <Select
                                value={formData.paymentMethod}
                                onValueChange={(value) =>
                                    setFormData({ ...formData, paymentMethod: value })
                                }
                            >
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {PAYMENT_METHODS.map((method) => (
                                        <SelectItem key={method} value={method}>
                                            {method}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="note">Note (optional)</Label>
                        <Input
                            id="note"
                            value={formData.note}
                            onChange={(e) =>
                                setFormData({ ...formData, note: e.target.value })
                            }
                            placeholder="Add a note..."
                        />
                    </div>

                    <div className="flex justify-end gap-2 pt-4">
                        <Button type="button" variant="outline" onClick={onClose}>
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={loading || formData.amount <= 0 || formData.amount > maxAmount}
                        >
                            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Record Payment
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}
