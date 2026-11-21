import React, { useEffect, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { enquiryService } from "../services/api";
import { StatsSkeleton, ChartSkeleton } from "../components/SkeletonLoader";
import {
  MdCalendarMonth,
  MdPendingActions,
  MdCheckCircleOutline,
  MdDoneAll,
  MdSpa,
  MdTrendingUp,
} from "react-icons/md";
import { Link } from "react-router-dom";

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [charts, setCharts] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await enquiryService.getStats();
      if (res.success) {
        setStats(res.stats);
        setCharts(res.charts);
      }
    } catch (err) {
      console.error("Failed to load stats", err);
    } finally {
      setLoading(false);
    }
  };

  // Highcharts Config for Daily Inquiries Trend
  const trendChartOptions = {
    chart: {
      type: "spline",
      backgroundColor: "transparent",
      style: { fontFamily: "'Plus Jakarta Sans', sans-serif" },
    },
    title: { text: "Daily Booking & Inquiry Volume", align: "left", style: { color: "#221910", fontWeight: "600" } },
    subtitle: { text: "Activity trend over the last 7 days", align: "left", style: { color: "#7c7267", fontSize: "12px" } },
    xAxis: {
      categories: charts?.dailyTrend?.categories || [],
      lineColor: "#e8dfd1",
      labels: { style: { color: "#7c7267" } },
    },
    yAxis: {
      title: { text: "Inquiries Count", style: { color: "#7c7267" } },
      gridLineColor: "#f7f1e7",
      min: 0,
      allowDecimals: false,
    },
    tooltip: {
      backgroundColor: "#221910",
      borderRadius: 12,
      style: { color: "#FCFBF8" },
      valueSuffix: " leads",
    },
    plotOptions: {
      spline: {
        lineWidth: 3,
        color: "#a67c32",
        marker: { radius: 5, fillColor: "#d4b370" },
      },
    },
    series: [
      {
        name: "Inquiries",
        data: charts?.dailyTrend?.data || [],
      },
    ],
    credits: { enabled: false },
  };

  // Highcharts Config for Branch Distribution Pie
  const branchPieOptions = {
    chart: {
      type: "pie",
      backgroundColor: "transparent",
      style: { fontFamily: "'Plus Jakarta Sans', sans-serif" },
    },
    title: { text: "Branch Distribution", align: "left", style: { color: "#221910", fontWeight: "600" } },
    subtitle: { text: "Inquiry share by spa location", align: "left", style: { color: "#7c7267", fontSize: "12px" } },
    tooltip: {
      pointFormat: "<b>{point.y}</b> inquiries ({point.percentage:.1f}%)",
      backgroundColor: "#221910",
      borderRadius: 12,
      style: { color: "#FCFBF8" },
    },
    plotOptions: {
      pie: {
        allowPointSelect: true,
        cursor: "pointer",
        colors: ["#a67c32", "#d4b370", "#4a3c31", "#856024"],
        dataLabels: {
          enabled: true,
          format: "<b>{point.name}</b>: {point.y}",
          style: { color: "#221910", fontSize: "12px", textOutline: "none" },
        },
      },
    },
    series: [
      {
        name: "Share",
        colorByPoint: true,
        data: charts?.branchDistribution || [],
      },
    ],
    credits: { enabled: false },
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#221910] to-[#3a2c20] text-white rounded-3xl p-6 sm:p-8 shadow-xl">
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#d4b370]">
              Executive Dashboard
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold font-serif">
              Just Relax Spa Inquiries
            </h1>
            <p className="text-sm text-stone-300 max-w-xl">
              Track real-time reservations, WhatsApp requests, and client contacts across Jouri Hotel &amp; Retaj Salwa Resort.
            </p>
          </div>
          <Link
            to="/enquiries"
            className="self-start sm:self-center px-6 py-3 bg-[#a67c32] hover:bg-[#d4b370] text-white font-semibold text-xs tracking-wider uppercase rounded-xl transition-all shadow-md flex items-center gap-2"
          >
            <MdCalendarMonth size={16} />
            <span>Manage All Inquiries</span>
          </Link>
        </div>
        <div className="absolute -right-10 -bottom-10 opacity-10 pointer-events-none">
          <MdSpa size={220} />
        </div>
      </div>

      {/* KPI Stats Cards with Skeletons */}
      {loading ? (
        <StatsSkeleton />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Total Inquiries */}
          <div className="bg-[#F7F1E7] border border-[#e8dfd1] rounded-2xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#7c7267] uppercase tracking-wider">
                Total Inquiries
              </span>
              <div className="w-9 h-9 rounded-xl bg-[#a67c32]/15 text-[#a67c32] flex items-center justify-center">
                <MdCalendarMonth size={20} />
              </div>
            </div>
            <div className="text-3xl font-serif font-bold text-[#221910]">
              {stats?.total || 0}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-medium">
              <MdTrendingUp size={14} />
              <span>Real-time website leads</span>
            </div>
          </div>

          {/* Pending Inquiries */}
          <div className="bg-[#F7F1E7] border border-[#e8dfd1] rounded-2xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#7c7267] uppercase tracking-wider">
                Action Required
              </span>
              <div className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-600 flex items-center justify-center">
                <MdPendingActions size={20} />
              </div>
            </div>
            <div className="text-3xl font-serif font-bold text-amber-600">
              {stats?.pending || 0}
            </div>
            <span className="text-xs text-[#7c7267]">Awaiting staff confirmation</span>
          </div>

          {/* Confirmed Appointments */}
          <div className="bg-[#F7F1E7] border border-[#e8dfd1] rounded-2xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#7c7267] uppercase tracking-wider">
                Confirmed
              </span>
              <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-600 flex items-center justify-center">
                <MdCheckCircleOutline size={20} />
              </div>
            </div>
            <div className="text-3xl font-serif font-bold text-emerald-700">
              {stats?.confirmed || 0}
            </div>
            <span className="text-xs text-[#7c7267]">Verified bookings</span>
          </div>

          {/* Completed Rituals */}
          <div className="bg-[#F7F1E7] border border-[#e8dfd1] rounded-2xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#7c7267] uppercase tracking-wider">
                Completed
              </span>
              <div className="w-9 h-9 rounded-xl bg-blue-500/15 text-blue-600 flex items-center justify-center">
                <MdDoneAll size={20} />
              </div>
            </div>
            <div className="text-3xl font-serif font-bold text-blue-700">
              {stats?.completed || 0}
            </div>
            <span className="text-xs text-[#7c7267]">Guests attended</span>
          </div>
        </div>
      )}

      {/* Highcharts Visualizations with Skeletons */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#e8dfd1] rounded-2xl p-6 shadow-sm">
          {loading ? <ChartSkeleton /> : <HighchartsReact highcharts={Highcharts} options={trendChartOptions} />}
        </div>
        <div className="bg-white border border-[#e8dfd1] rounded-2xl p-6 shadow-sm">
          {loading ? <ChartSkeleton /> : <HighchartsReact highcharts={Highcharts} options={branchPieOptions} />}
        </div>
      </div>

      {/* Top Treatments Section */}
      <div className="bg-[#F7F1E7] border border-[#e8dfd1] rounded-2xl p-6 shadow-sm">
        <h3 className="font-serif font-bold text-lg text-[#221910] mb-4">
          Most Popular Requested Rituals
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {charts?.topTreatments && charts.topTreatments.length > 0 ? (
            charts.topTreatments.map((t, idx) => (
              <div
                key={idx}
                className="p-4 bg-white rounded-xl border border-[#e8dfd1] flex items-center justify-between shadow-xs"
              >
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#221910] line-clamp-1">{t.name}</p>
                  <p className="text-[11px] text-[#a67c32] font-medium">{t.count} Requests</p>
                </div>
                <span className="w-7 h-7 rounded-full bg-[#a67c32]/10 text-[#a67c32] font-bold text-xs flex items-center justify-center">
                  #{idx + 1}
                </span>
              </div>
            ))
          ) : (
            <p className="text-sm text-[#7c7267]">No treatment data available yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
