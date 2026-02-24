"use client";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import StatsCard from "@/components/dashboard/StatsCard";
import RevenueChart from "@/components/dashboard/RevenueChart";
import ClassDistributionChart from "@/components/dashboard/ClassDistributionChart";
import RecentAdmissions from "@/components/dashboard/RecentAdmissions";
import { dashboardService } from "@/services/dashboardService";
import type { DashboardData } from "@/types";
import {
    Users,
    IndianRupee,
    Clock,
    TrendingUp,
    Loader2,
    AlertCircle,
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function DashboardPage() {
    const [data, setData] = useState<DashboardData | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {
        try {
            setLoading(true);
            const result = await dashboardService.getData();
            setData(result);
        } catch {
            setError("Failed to load dashboard data");
        } finally {
            setLoading(false);
        }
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

    if (error) {
        return (
            <DashboardLayout>
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout>
            <div className="space-y-6">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Dashboard</h2>
                    <p className="text-muted-foreground">
                        Overview of your coaching institute
                    </p>
                </div>

                {/* Stats cards */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <StatsCard
                        title="Total Students"
                        value={data?.totalStudents || 0}
                        icon={Users}
                        iconClassName="bg-blue-500/10 text-blue-500"
                    />
                    <StatsCard
                        title="Fee Collected"
                        value={`₹${(data?.totalCollected || 0).toLocaleString()}`}
                        icon={IndianRupee}
                        iconClassName="bg-green-500/10 text-green-500"
                    />
                    <StatsCard
                        title="Fee Pending"
                        value={`₹${(data?.totalPending || 0).toLocaleString()}`}
                        icon={Clock}
                        iconClassName="bg-orange-500/10 text-orange-500"
                    />
                    <StatsCard
                        title="Total Revenue"
                        value={`₹${(data?.totalFee || 0).toLocaleString()}`}
                        icon={TrendingUp}
                        iconClassName="bg-purple-500/10 text-purple-500"
                    />
                </div>

                {/* Charts */}
                <div className="grid gap-6 lg:grid-cols-2">
                    <RevenueChart data={data?.monthlyRevenue || []} />
                    <ClassDistributionChart data={data?.classDistribution || []} />
                </div>

                {/* Recent admissions */}
                <RecentAdmissions data={data?.recentAdmissions || []} />
            </div>
        </DashboardLayout>
    );
}
