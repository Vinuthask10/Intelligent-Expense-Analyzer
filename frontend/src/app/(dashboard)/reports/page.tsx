"use client";

import { FileDown, Calendar, FileText, Target } from "lucide-react";

export default function ReportsPage() {
  const handleDownload = (reportName: string, format: "pdf" | "csv") => {
    if (format === "pdf") {
      // Create a professional printable report view
      const printWindow = window.open('', '_blank');
      if (!printWindow) return;

      const isMonthly = reportName.includes("Monthly");
      const content = isMonthly ? `
        <div style="font-family: Arial, sans-serif; padding: 40px; color: #333;">
          <h1 style="color: #00e5ff; border-bottom: 2px solid #00e5ff; padding-bottom: 10px;">FINANCIAL REPORT: ${reportName}</h1>
          <p><strong>DATE GENERATED:</strong> ${new Date().toLocaleDateString()}</p>
          <div style="margin-top: 30px; background: #f9f9f9; padding: 20px; border-radius: 10px;">
            <h2 style="margin-top: 0;">MONTHLY PERFORMANCE SUMMARY</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee;">Total Income</td><td style="text-align: right;">₹85,000.00</td></tr>
              <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee;">Total Expenses</td><td style="text-align: right;">₹32,450.00</td></tr>
              <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee;"><strong>Net Savings</strong></td><td style="text-align: right;"><strong>₹52,550.00</strong></td></tr>
              <tr><td style="padding: 8px 0;">Savings Rate</td><td style="text-align: right;">61.8%</td></tr>
            </table>
          </div>
          <h3 style="margin-top: 30px;">TOP CATEGORY SPENDING</h3>
          <ul style="line-height: 1.8;">
            <li>Rent: ₹12,000.00</li>
            <li>Food: ₹8,400.00</li>
            <li>Shopping: ₹5,200.00</li>
            <li>Travel: ₹4,300.00</li>
          </ul>
          <div style="margin-top: 30px; border-left: 4px solid #b026ff; padding-left: 15px; font-style: italic;">
            <strong>AI INSIGHT:</strong> Your spending on Food is 15% higher than last month. Consider reducing dining out to increase savings.
          </div>
        </div>
      ` : `
        <div style="font-family: Arial, sans-serif; padding: 40px; color: #333;">
          <h1 style="color: #00e676; border-bottom: 2px solid #00e676; padding-bottom: 10px;">AI FORECAST: ${reportName}</h1>
          <p><strong>PROJECTION PERIOD:</strong> 2026-2027</p>
          <div style="margin-top: 30px; background: #f9f9f9; padding: 20px; border-radius: 10px;">
            <h2 style="margin-top: 0;">YEARLY FINANCIAL PROJECTION</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee;">Projected Total Income</td><td style="text-align: right;">₹1,020,000.00</td></tr>
              <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee;">Projected Expenses</td><td style="text-align: right;">₹389,400.00</td></tr>
              <tr><td style="padding: 8px 0;"><strong>Projected Annual Savings</strong></td><td style="text-align: right;"><strong>₹630,600.00</strong></td></tr>
            </table>
          </div>
          <h3 style="margin-top: 30px;">TAX OPTIMIZATION ADVICE</h3>
          <p>Invest ₹1,50,000 in 80C instruments. Consider NPS for additional ₹50,000 deduction.</p>
          <h3 style="margin-top: 30px;">WEALTH GOAL TRACKING</h3>
          <p>Emergency Fund: <strong>On Track</strong> (6 Months covered)<br>Investment Goal: <strong>85% Completed</strong></p>
        </div>
      `;

      printWindow.document.write(`
        <html>
          <head><title>${reportName}</title></head>
          <body>
            ${content}
            <script>
              window.onload = function() {
                window.print();
                window.onafterprint = function() { window.close(); };
              }
            </script>
          </body>
        </html>
      `);
      printWindow.document.close();
    } else {
      // Keep CSV logic as it is very reliable
      const content = "Category,Spent,Limit,Status\\nFood,4200,5000,Within Limit\\nRent,12000,12000,Limit Reached\\nTravel,1200,3000,Within Limit";
      const blob = new Blob([content], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${reportName.toLowerCase().replace(/ /g, "_")}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Financial Reports</h2>
      <p className="text-gray-400">Export your financial data in multiple formats for offline analysis.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-panel p-6 rounded-2xl border border-white/5 glass flex flex-col justify-between h-[220px]">
          <div>
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 text-primary">
              <Calendar className="w-6 h-6" />
            </div>
            <h4 className="text-white font-semibold text-lg">Monthly Summary</h4>
            <p className="text-gray-400 text-sm mt-2">Complete breakdown of May 2026 expenses and savings.</p>
          </div>
          <button onClick={() => handleDownload("Monthly Summary May 2026", "pdf")} className="w-full bg-white/5 hover:bg-white/10 text-white font-medium py-2.5 rounded-xl border border-white/10 flex items-center justify-center gap-2 transition-all mt-4">
            <FileDown className="w-4 h-4" />
            Download PDF
          </button>
        </div>

        <div className="bg-panel p-6 rounded-2xl border border-white/5 glass flex flex-col justify-between h-[220px]">
          <div>
            <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mb-4 text-secondary">
              <FileText className="w-6 h-6" />
            </div>
            <h4 className="text-white font-semibold text-lg">Category Report</h4>
            <p className="text-gray-400 text-sm mt-2">Deep dive into category-wise spending patterns over 6 months.</p>
          </div>
          <button onClick={() => handleDownload("Category Distribution Report", "csv")} className="w-full bg-white/5 hover:bg-white/10 text-white font-medium py-2.5 rounded-xl border border-white/10 flex items-center justify-center gap-2 transition-all mt-4">
            <FileDown className="w-4 h-4" />
            Download Excel
          </button>
        </div>

        <div className="bg-panel p-6 rounded-2xl border border-white/5 glass flex flex-col justify-between h-[220px]">
          <div>
            <div className="w-12 h-12 bg-success/10 rounded-xl flex items-center justify-center mb-4 text-success">
              <Target className="w-6 h-6" />
            </div>
            <h4 className="text-white font-semibold text-lg">Yearly Forecast</h4>
            <p className="text-gray-400 text-sm mt-2">AI-generated projection of your yearly savings and tax liability.</p>
          </div>
          <button onClick={() => handleDownload("Yearly AI Forecast", "pdf")} className="w-full bg-white/5 hover:bg-white/10 text-white font-medium py-2.5 rounded-xl border border-white/10 flex items-center justify-center gap-2 transition-all mt-4">
            <FileDown className="w-4 h-4" />
            Download PDF
          </button>
        </div>
      </div>
    </div>
  );
}
