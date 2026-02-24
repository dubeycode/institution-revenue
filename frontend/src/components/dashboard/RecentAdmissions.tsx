"use client";

import { format } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import type { Student } from "@/types";

interface RecentAdmissionsProps {
    data: Student[];
}

export default function RecentAdmissions({ data }: RecentAdmissionsProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-base font-semibold">Recent Admissions</CardTitle>
            </CardHeader>
            <CardContent>
                {data.length === 0 ? (
                    <div className="flex h-32 items-center justify-center text-muted-foreground">
                        No recent admissions
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Class</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Fee</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {data.map((student) => (
                                    <TableRow key={student._id}>
                                        <TableCell className="font-medium">{student.name}</TableCell>
                                        <TableCell>{student.className}</TableCell>
                                        <TableCell className="text-muted-foreground">
                                            {format(new Date(student.admissionDate), "dd MMM yyyy")}
                                        </TableCell>
                                        <TableCell>₹{student.totalFee.toLocaleString()}</TableCell>
                                        <TableCell>
                                            <Badge
                                                variant={student.status === "Paid" ? "default" : "destructive"}
                                                className="text-xs"
                                            >
                                                {student.status}
                                            </Badge>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
