"use client";

import React, { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { SummaryItem } from "@/types/interface";
import {
    CheckCircle2,
    XCircle,
    MinusCircle,
    BookOpen,
    PenLine,
    Printer,
} from "lucide-react";

const categoryBadges: Record<
    string,
    { icon: string; bg: string; text: string }
> = {
    Physics: { icon: "⚛", bg: "bg-blue-50", text: "text-blue-700" },
    Chemistry: { icon: "⚗", bg: "bg-amber-50", text: "text-amber-700" },
    Biology: { icon: "🧬", bg: "bg-emerald-50", text: "text-emerald-700" },
    English: { icon: "📖", bg: "bg-purple-50", text: "text-purple-700" },
    General: { icon: "📘", bg: "bg-slate-50", text: "text-slate-700" },
};

function getPerformance(pct: number): { label: string; cls: string } {
    if (pct >= 80) return { label: "Excellent", cls: "bg-emerald-100 text-emerald-700" };
    if (pct >= 60) return { label: "Good", cls: "bg-blue-100 text-blue-700" };
    if (pct >= 40) return { label: "Average", cls: "bg-amber-100 text-amber-700" };
    return { label: "Needs Improvement", cls: "bg-red-100 text-red-700" };
}

function useCountUp(target: number, duration = 900): number {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (target === 0) return;
        const sign = target < 0 ? -1 : 1;
        const abs = Math.abs(target);

        // Snap to final value immediately when print dialog opens so the
        // printed score is never stuck mid-animation.
        const snapToFinal = () => setCount(target);
        window.addEventListener("beforeprint", snapToFinal);

        const startTime = performance.now();
        const tick = (now: number) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
            setCount(sign * Math.round(eased * abs));
            if (progress < 1) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);

        return () => window.removeEventListener("beforeprint", snapToFinal);
    }, [target, duration]);

    return count;
}

function StatRow({
    icon: Icon,
    label,
    value,
    valueClass = "",
}: {
    icon: React.ElementType;
    label: string;
    value: number;
    valueClass?: string;
}) {
    return (
        <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-1.5 text-muted-foreground">
                <Icon size={13} />
                {label}
            </div>
            <span className={`font-semibold tabular-nums ${valueClass}`}>
                {value}
            </span>
        </div>
    );
}

export default function SummaryCards({ summary }: { summary: SummaryItem[] }) {
    if (!summary || summary.length === 0) return null;

    const totalStats = summary.reduce(
        (acc, curr) => {
            acc.total += curr.Total;
            acc.attempted += curr.Attempted;
            acc.correct += curr.Correct;
            acc.incorrect += curr.Incorrect;
            return acc;
        },
        { total: 0, attempted: 0, correct: 0, incorrect: 0 }
    );

    const totalScore = totalStats.correct * 5 - totalStats.incorrect;
    const maxTotal = totalStats.total * 5;
    const scorePct = Math.max(0, Math.round((totalScore / maxTotal) * 100));
    const accuracyPct =
        totalStats.attempted > 0
            ? Math.round((totalStats.correct / totalStats.attempted) * 100)
            : 0;

    const performance = getPerformance(scorePct);
    const animatedScore = useCountUp(totalScore);

    return (
        <div className="space-y-5 mt-4">
            {/* Overall Score Card */}
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
            >
                <Card className="border border-primary/20 bg-gradient-to-br from-primary/5 via-primary/[0.07] to-primary/10 shadow-lg overflow-hidden">
                    <CardContent className="p-6 md:p-8">
                        <div className="flex items-start justify-between mb-6">
                            <div>
                                <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">
                                    Final Score
                                </p>
                                <div className="flex items-baseline gap-1">
                                    <span className="text-5xl font-bold text-primary tabular-nums leading-none">
                                        {animatedScore}
                                    </span>
                                    <span className="text-xl text-muted-foreground font-medium">
                                        /{maxTotal}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2 mt-2.5 flex-wrap">
                                    <span
                                        className={`text-xs font-semibold px-2.5 py-1 rounded-full ${performance.cls}`}
                                    >
                                        {performance.label}
                                    </span>
                                    <span className="text-xs text-muted-foreground">
                                        {scorePct}% score · {accuracyPct}%
                                        accuracy
                                    </span>
                                </div>
                            </div>

                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => window.print()}
                                className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground print:hidden"
                            >
                                <Printer size={13} />
                                Print
                            </Button>
                        </div>

                        {/* Stats grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 mb-6 md:border-t md:border-primary/10 md:pt-5">
                            <StatRow
                                icon={BookOpen}
                                label="Total Questions"
                                value={totalStats.total}
                            />
                            <StatRow
                                icon={PenLine}
                                label="Attempted"
                                value={totalStats.attempted}
                            />
                            <StatRow
                                icon={CheckCircle2}
                                label="Correct"
                                value={totalStats.correct}
                                valueClass="text-emerald-600"
                            />
                            <StatRow
                                icon={XCircle}
                                label="Incorrect"
                                value={totalStats.incorrect}
                                valueClass="text-red-500"
                            />
                            <StatRow
                                icon={MinusCircle}
                                label="Not Answered"
                                value={totalStats.total - totalStats.attempted}
                                valueClass="text-muted-foreground"
                            />
                        </div>

                        {/* Score bar */}
                        <div>
                            <div className="flex justify-between text-xs mb-1.5">
                                <span className="text-muted-foreground">
                                    Score percentage
                                </span>
                                <span className="font-semibold text-primary">
                                    {scorePct}%
                                </span>
                            </div>
                            <Progress value={scorePct} className="h-2" />
                        </div>
                    </CardContent>
                </Card>
            </motion.div>

            {/* Subject Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 print-grid">
                {summary.map((item, index) => {
                    const category = item.Category || "General";
                    const badge = categoryBadges[category] || {
                        icon: "📋",
                        bg: "bg-gray-50",
                        text: "text-gray-700",
                    };
                    const score = item.Correct * 5 - item.Incorrect;
                    const maxScore = item.Total * 5;
                    const pct = Math.max(
                        0,
                        Math.round((score / maxScore) * 100)
                    );
                    const perf = getPerformance(pct);

                    return (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.3,
                                delay: 0.1 + index * 0.08,
                            }}
                        >
                            <Card className="hover:shadow-md transition-shadow duration-200 border border-border/60 bg-white h-full">
                                <CardContent className="p-5">
                                    {/* Header */}
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-2">
                                            <div
                                                className={`w-8 h-8 rounded-lg ${badge.bg} flex items-center justify-center text-base`}
                                            >
                                                {badge.icon}
                                            </div>
                                            <span className="font-semibold text-sm text-foreground">
                                                {category}
                                            </span>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-2xl font-bold text-primary tabular-nums leading-none">
                                                {score}
                                            </span>
                                            <span className="text-xs text-muted-foreground">
                                                /{maxScore}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Performance badge */}
                                    <div className="mb-3">
                                        <span
                                            className={`text-xs font-medium px-2 py-0.5 rounded-full ${perf.cls}`}
                                        >
                                            {perf.label}
                                        </span>
                                    </div>

                                    {/* Stats */}
                                    <div className="space-y-1.5 text-xs">
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">
                                                Attempted
                                            </span>
                                            <span className="font-medium">
                                                {item.Attempted}/{item.Total}
                                            </span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">
                                                Correct
                                            </span>
                                            <span className="font-semibold text-emerald-600">
                                                {item.Correct}
                                            </span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">
                                                Incorrect
                                            </span>
                                            <span className="font-semibold text-red-500">
                                                {item.Incorrect}
                                            </span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">
                                                Not Answered
                                            </span>
                                            <span className="font-medium">
                                                {item["Not Answered"]}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Progress */}
                                    <div className="mt-4">
                                        <div className="flex justify-between text-xs mb-1">
                                            <span className="text-muted-foreground">
                                                Score
                                            </span>
                                            <span className="font-medium">
                                                {pct}%
                                            </span>
                                        </div>
                                        <Progress
                                            value={pct}
                                            className="h-1.5"
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
