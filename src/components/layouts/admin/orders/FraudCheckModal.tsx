
"use client";

import {
  X,
  ShieldCheck,
  Package,
  CheckCircle2,
  XCircle,
  Truck,
} from "lucide-react";

interface FraudCheckModalProps {
  open: boolean;
  onClose: () => void;
  phone: string;
  report: Record<string, any> | null;
}

const getNumber = (...values: unknown[]): number | null => {
  for (const value of values) {
    if (value !== null && value !== undefined && value !== "") {
      const number = Number(value);
      if (Number.isFinite(number)) return number;
    }
  }

  return null;
};

const formatValue = (value: number | null) =>
  value === null ? "N/A" : value.toLocaleString("en-BD");

const FraudCheckModal = ({
  open,
  onClose,
  phone,
  report,
}: FraudCheckModalProps) => {
  if (!open || !report) return null;

  const data = report.data?.report ?? report.data ?? report;

  const total = getNumber(
    data.total_parcels,
    data.total_orders
  );

  const delivered = getNumber(
    data.delivered_count,
    data.total_delivered
  );

  const cancelled = getNumber(
    data.cancelled_count,
    data.total_cancelled
  );

  const successRate = getNumber(
    data.delivery_ratio,
    data.success_ratio
  );

  const cancellationRate = getNumber(
    data.cancellation_ratio
  );

  const totalReports = getNumber(data.total_reports);

  const volumeRange = data.volume_range ?? null;
  const volumeBand = data.volume_band ?? null;

  const fraudReports = Array.isArray(data.total_fraud_reports)
    ? data.total_fraud_reports
    : [];

  const StatCard = ({
    icon: Icon,
    label,
    value,
    color = "text-foreground",
  }: {
    icon: any;
    label: string;
    value: string;
    color?: string;
  }) => (
    <div className="rounded-lg border p-4">
      <Icon className={`mb-2 h-5 w-5 ${color}`} />

      <p className="text-xs text-muted-foreground">
        {label}
      </p>

      <p className={`mt-1 text-2xl font-bold ${color}`}>
        {value}
      </p>
    </div>
  );

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-xl border bg-background shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-primary/10 p-2">
              <ShieldCheck className="h-5 w-5 text-primary" />
            </div>

            <div>
              <h2 className="font-semibold">
                Customer Fraud Report
              </h2>

              <p className="text-xs text-muted-foreground">
                Steadfast • {phone}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-2 hover:bg-muted"
            aria-label="Close report"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4 p-5">

          {/* Order Statistics */}
          <div className="grid grid-cols-2 gap-3">

            <StatCard
              icon={Package}
              label="Total Orders"
              value={
                total !== null
                  ? formatValue(total)
                  : volumeRange ?? "N/A"
              }
            />

            <StatCard
              icon={Truck}
              label="Order Volume"
              value={
                volumeBand
                  ? String(volumeBand).toUpperCase()
                  : "N/A"
              }
            />

        

         

            <StatCard
              icon={CheckCircle2}
              label="Success Rate"
              value={
                successRate === null
                  ? "N/A"
                  : `${successRate}%`
              }
              color="text-green-600"
            />

            <StatCard
              icon={XCircle}
              label="Cancellation Rate"
              value={
                cancellationRate === null
                  ? "N/A"
                  : `${cancellationRate}%`
              }
              color="text-red-600"
            />

          </div>

          {/* Fraud Reports */}
          <div className="rounded-lg border p-4">
            <p className="text-sm font-semibold">
              Fraud Reports
            </p>

            <p className="mt-1 text-sm text-muted-foreground">
              Total Reports: {formatValue(totalReports)}
            </p>

            {fraudReports.length > 0 ? (
              <div className="mt-3 space-y-2">
                {fraudReports.map((item: any, index: number) => (
                  <div
                    key={index}
                    className="rounded-md bg-muted p-3 text-sm"
                  >
                    {typeof item === "string"
                      ? item
                      : JSON.stringify(item)}
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-xs text-muted-foreground">
                No detailed fraud reports returned by the API.
              </p>
            )}
          </div>

          {/* Scoring Warning */}
          {data.scoring_disabled && (
            <div className="rounded-lg border border-amber-500/30 bg-amber-500/5 p-3">
              <p className="text-xs text-amber-600">
                Steadfast scoring is currently disabled.
                Some report fields may not be available.
              </p>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="border-t p-4">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Close Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default FraudCheckModal;
