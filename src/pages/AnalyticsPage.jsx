import React, { useEffect, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { enquiryService } from "../services/api";
import { ChartSkeleton } from "../components/SkeletonLoader";
import { MdInsertChart, MdAnalytics, MdTrendingUp, MdSpa } from "react-icons/md";

export default function AnalyticsPage() {
  const [loading, setLoading] = useState(true);
  const [charts, setCharts] = useState(null);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await enquiryService.getStats();
      if (res.success) {
        setCharts(res.charts);
        setStats(res.stats);
      }
    } catch (err) {
      console.error("Failed to load analytics", err);
    } finally {
      setLoading(false);
    }
  };

  // Treatment Demand Bar Chart
  const treatmentBarOptions = {
    chart: {
      type: "column",
      backgroundColor: "transparent",
      style: { fontFamily: "'Plus Jakarta Sans', sans-serif" },
    },
    title: { text: "Top Treatment Demand", align: "left", style: { color: "#221910", fontWeight: "600" } },
    subtitle: { text: "Breakdown of inquiries by ritual/massage", align: "left", style: { color: "#7c7267", fontSize: "12px" } },
    xAxis: {
      categories: charts?.topTreatments?.map((t) => t.name) || [],
      lineColor: "#e8dfd1",
      labels: {
        style: { color: "#7c7267", fontSize: "11px" },
      },
    },
    yAxis: {
      title: { text: "Number of Inquiries", style: { color: "#7c7267" } },
      gridLineColor: "#f7f1e7",
      min: 0,
      allowDecimals: false,
    },
    plotOptions: {
      column: {
        borderRadius: 8,
        color: "#a67c32",
        dataLabels: { enabled: true, style: { color: "#221910", fontSize: "11px" } },
      },
    },
    series: [
      {
        name: "Inquiries",
        data: charts?.topTreatments?.map((t) => t.count) || [],
      },
    ],
    credits: { enabled: false },
  };

  // Status Funnel Pie
  const statusPieOptions = {
    chart: {
      type: "pie",
      backgroundColor: "transparent",
      style: { fontFamily: "'Plus Jakarta Sans', sans-serif" },
    },
    title: { text: "Conversion & Status Health", align: "left", style: { color: "#221910", fontWeight: "600" } },
    subtitle: { text: "Pending vs Confirmed vs Completed vs Cancelled", align: "left", style: { color: "#7c7267", fontSize: "12px" } },
    tooltip: {
      pointFormat: "<b>{point.y}</b> ({point.percentage:.1f}%)",
      backgroundColor: "#221910",
      borderRadius: 12,
      style: { color: "#FCFBF8" },
    },
    plotOptions: {
      pie: {
        innerSize: "60%",
        colors: ["#ecc94b", "#38a169", "#3182ce", "#e53e3e"],
        dataLabels: {
          enabled: true,
          format: "{point.name}: {point.y}",
          style: { color: "#221910", fontSize: "11px" },
        },
      },
    },
    series: [
      {
        name: "Count",
        data: [
          { name: "Pending", y: stats?.pending || 0 },
          { name: "Confirmed", y: stats?.confirmed || 0 },
          { name: "Completed", y: stats?.completed || 0 },
          { name: "Cancelled", y: stats?.cancelled || 0 },
        ],
      },
    ],
    credits: { enabled: false },
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div className="bg-white border border-[#e8dfd1] rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#a67c32]/15 text-[#a67c32] flex items-center justify-center">
            <MdAnalytics size={22} />
          </div>
          <div>
            <h2 className="text-xl font-bold font-serif text-[#221910]">
              Performance &amp; Lead Conversion
            </h2>
            <p className="text-xs text-[#7c7267]">
              Evaluate guest acquisition and booking conversion across both luxury properties in Doha.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-[#e8dfd1] rounded-2xl p-6 shadow-sm">
          {loading ? <ChartSkeleton /> : <HighchartsReact highcharts={Highcharts} options={treatmentBarOptions} />}
        </div>
        <div className="bg-white border border-[#e8dfd1] rounded-2xl p-6 shadow-sm">
          {loading ? <ChartSkeleton /> : <HighchartsReact highcharts={Highcharts} options={statusPieOptions} />}
        </div>
      </div>

      {/* Conversion Insights Card */}
      <div className="bg-[#F7F1E7] border border-[#e8dfd1] rounded-2xl p-6 shadow-sm">
        <h3 className="font-serif font-bold text-base text-[#221910] mb-3">
          Executive Summary &amp; Key Takeaways
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-[#554d42]">
          <div className="p-4 bg-white rounded-xl border border-[#e8dfd1] space-y-1">
            <span className="font-bold text-[#a67c32] uppercase text-[10px]">Lead Conversion Rate</span>
            <p className="text-2xl font-serif font-bold text-[#221910]">
              {stats?.conversionRate || 0}%
            </p>
            <p className="text-[#7c7267]">Proportion of inquiries converted to confirmed visits.</p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-[#e8dfd1] space-y-1">
            <span className="font-bold text-[#a67c32] uppercase text-[10px]">Peak Demand Hours</span>
            <p className="text-lg font-bold text-[#221910]">17:00 – 21:00</p>
            <p className="text-[#7c7267]">Evening bath &amp; massage suites receive the highest inquiries.</p>
          </div>
          <div className="p-4 bg-white rounded-xl border border-[#e8dfd1] space-y-1">
            <span className="font-bold text-[#a67c32] uppercase text-[10px]">Guest Preference</span>
            <p className="text-lg font-bold text-[#221910]">Moroccan Hammam</p>
            <p className="text-[#7c7267]">Signature Hammam rituals remain the primary revenue driver.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
