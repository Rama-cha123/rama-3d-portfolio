import { AlertTriangle, Cpu, Layers, Satellite } from "lucide-react";
import { lazy, Suspense, useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const SmartSatCanvas = lazy(() => import("./SmartSatCanvas"));

const conceptualTelemetry = [
  { t: "00:00", voltage: 28.4, forecast: 28.3, reconError: 0.14 },
  { t: "04:00", voltage: 28.3, forecast: 28.2, reconError: 0.16 },
  { t: "08:00", voltage: 28.1, forecast: 28.1, reconError: 0.19 },
  { t: "12:00", voltage: 27.6, forecast: 27.8, reconError: 0.34 },
  { t: "16:00", voltage: 26.7, forecast: 26.9, reconError: 0.78 },
  { t: "20:00", voltage: 26.4, forecast: 26.5, reconError: 0.89 },
  { t: "24:00", voltage: 27.5, forecast: 27.7, reconError: 0.31 },
];

const conceptualShap = [
  { feature: "Battery Bus Voltage", impact: 0.42 },
  { feature: "Solar Array Temp Δ", impact: 0.31 },
  { feature: "Gyro Drift Z-Axis", impact: 0.18 },
  { feature: "S-Band SNR", impact: 0.09 },
];

export function SmartSatVisual({ compact = false }: { compact?: boolean }) {
  const [mounted, setMounted] = useState(false);
  const [webgl, setWebgl] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const c = document.createElement("canvas");
      setWebgl(!!(c.getContext("webgl2") || c.getContext("webgl")));
    } catch {
      setWebgl(false);
    }
  }, []);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-12">
        <div className="relative h-52 overflow-hidden rounded-2xl border border-cyan/25 bg-background/80 sm:col-span-5">
          {mounted && webgl ? (
            <Suspense fallback={<SatFallback />}>
              <SmartSatCanvas />
            </Suspense>
          ) : (
            <SatFallback />
          )}
          <div className="pointer-events-none absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-cyan/30 bg-surface/90 px-2.5 py-1 font-mono text-[10px] text-cyan">
            <Satellite className="size-3" aria-hidden="true" />
            3D ORBIT MODEL
          </div>
          <div className="pointer-events-none absolute bottom-2.5 left-3 right-3 flex items-center justify-between font-mono text-[10px] text-muted-foreground">
            <span>Conceptual Telemetry View</span>
            <span className="text-amber-300">Drift @ 16:00–20:00</span>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-background/80 p-4 sm:col-span-7">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-cyan">
              LSTM Reconstruction Error vs. Anomaly Threshold
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/40 bg-amber-400/10 px-2.5 py-0.5 font-mono text-[10px] text-amber-300">
              <AlertTriangle className="size-3" aria-hidden="true" />
              Conceptual Alert Window
            </span>
          </div>
          <div className={compact ? "h-36 w-full" : "h-44 w-full"}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={conceptualTelemetry}>
                <defs>
                  <linearGradient id="satErrGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(148,163,184,0.1)" strokeDasharray="3 3" />
                <XAxis dataKey="t" stroke="#94A3B8" fontSize={10} />
                <YAxis stroke="#94A3B8" fontSize={10} domain={[0, 1]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0B1224",
                    border: "1px solid rgba(0,217,255,0.3)",
                    borderRadius: "10px",
                    color: "#F1F5F9",
                    fontSize: "11px",
                  }}
                />
                <ReferenceLine y={0.55} stroke="#f59e0b" strokeDasharray="4 4" />
                <Area
                  type="monotone"
                  dataKey="reconError"
                  name="Recon Error"
                  stroke="#8B5CF6"
                  strokeWidth={2}
                  fill="url(#satErrGrad)"
                  isAnimationActive={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {!compact && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-background/80 p-4">
            <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-cyan">
              <Cpu className="size-3.5" aria-hidden="true" />
              Transformer Forecast vs. Bus Voltage (V)
            </p>
            <div className="mt-3 h-40 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={conceptualTelemetry}>
                  <CartesianGrid stroke="rgba(148,163,184,0.1)" strokeDasharray="3 3" />
                  <XAxis dataKey="t" stroke="#94A3B8" fontSize={10} />
                  <YAxis stroke="#94A3B8" fontSize={10} domain={[25.5, 29]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0B1224",
                      border: "1px solid rgba(0,217,255,0.3)",
                      borderRadius: "10px",
                      color: "#F1F5F9",
                      fontSize: "11px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="voltage"
                    name="Actual (V)"
                    stroke="#00D9FF"
                    fill="rgba(0,217,255,0.12)"
                    isAnimationActive={false}
                  />
                  <Area
                    type="monotone"
                    dataKey="forecast"
                    name="Forecast (V)"
                    stroke="#8B5CF6"
                    fill="transparent"
                    strokeDasharray="4 4"
                    isAnimationActive={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-background/80 p-4">
            <p className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-violet">
              <Layers className="size-3.5" aria-hidden="true" />
              SHAP Attribution (Conceptual Channel Impact)
            </p>
            <div className="mt-3 h-40 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={conceptualShap} layout="vertical" margin={{ left: 10, right: 12 }}>
                  <CartesianGrid stroke="rgba(148,163,184,0.1)" horizontal={false} />
                  <XAxis type="number" hide domain={[0, 0.5]} />
                  <YAxis
                    type="category"
                    dataKey="feature"
                    width={120}
                    stroke="#94A3B8"
                    fontSize={10}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0B1224",
                      border: "1px solid rgba(139,92,246,0.35)",
                      borderRadius: "10px",
                      color: "#F1F5F9",
                      fontSize: "11px",
                    }}
                  />
                  <Bar
                    dataKey="impact"
                    name="SHAP Share"
                    fill="#00D9FF"
                    radius={[0, 6, 6, 0]}
                    isAnimationActive={false}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SatFallback() {
  return (
    <div className="grid h-full place-items-center bg-surface/60 text-center">
      <div className="space-y-2">
        <Satellite className="mx-auto size-10 text-cyan" aria-hidden="true" />
        <p className="font-mono text-xs text-muted-foreground">SmartSat Telemetry Concept</p>
      </div>
    </div>
  );
}
