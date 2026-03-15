import { useState } from "react";

const steps = [
  {
    id: 1,
    label: "INITIALIZE",
    sublabel: "Step 1",
    desc: "Create an empty list for Selected_Towers",
    code: "selected_towers = []",
    color: "#00FFD1",
    icon: "⚙",
    shape: "terminal",
  },
  {
    id: 2,
    label: "GEOMETRIC FILTERING",
    sublabel: "Step 2",
    desc: "Identify intersection points of circles centered at each house",
    code: "candidates = get_candidate_centers(houses, R)",
    color: "#FFD700",
    icon: "◎",
    shape: "process",
  },
  {
    id: 3,
    label: "EVALUATE",
    sublabel: "Step 3",
    desc: "For each intersection point, count how many houses fall within distance R",
    code: "coverage_map = [{center: c, covered: {...}} for c in candidates]",
    color: "#FF6B9D",
    icon: "⚖",
    shape: "process",
  },
  {
    id: 4,
    label: "MAXIMIZE",
    sublabel: "Step 4",
    desc: "Select the point with the highest count",
    code: "best = max(coverage_map, key=lambda x: len(x['covered'] & uncovered))",
    color: "#A78BFA",
    icon: "↑",
    shape: "decision",
  },
  {
    id: 5,
    label: "UPDATE",
    sublabel: "Step 5",
    desc: "Remove the covered houses from the to-do list",
    code: "uncovered -= best_candidate['covered']",
    color: "#34D399",
    icon: "✓",
    shape: "process",
  },
  {
    id: 6,
    label: "TERMINATE",
    sublabel: "Step 6",
    desc: "Stop when the to-do list is empty",
    code: "while uncovered: ... # loop ends here",
    color: "#F87171",
    icon: "■",
    shape: "terminal",
  },
];

const shapeStyle = (shape, color) => {
  const base = {
    border: `2px solid ${color}`,
    background: `${color}12`,
    position: "relative",
  };
  if (shape === "terminal") return { ...base, borderRadius: "999px" };
  if (shape === "decision") return { ...base, borderRadius: "12px", transform: "none" };
  return { ...base, borderRadius: "8px" };
};

export default function Flowchart() {
  const [active, setActive] = useState(null);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0a0a0f",
        fontFamily: "'Courier New', monospace",
        padding: "40px 20px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "48px" }}>
        <div style={{ color: "#00FFD1", fontSize: "11px", letterSpacing: "6px", marginBottom: "8px" }}>
          ALGORITHM VISUALIZATION
        </div>
        <h1
          style={{
            color: "#fff",
            fontSize: "clamp(20px, 4vw, 32px)",
            fontWeight: 700,
            margin: 0,
            letterSpacing: "2px",
          }}
        >
          CELLULAR TOWER PLACEMENT
        </h1>
        <div style={{ color: "#ffffff40", fontSize: "12px", marginTop: "6px", letterSpacing: "3px" }}>
          GREEDY SET COVER · GEOMETRIC FILTERING
        </div>
      </div>

      {/* Flowchart */}
      <div style={{ width: "100%", maxWidth: "560px", display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }}>
        {steps.map((step, idx) => (
          <div key={step.id} style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center" }}>
            {/* Decision diamond label for step 4 */}
            {step.shape === "decision" && (
              <div style={{ color: step.color, fontSize: "10px", letterSpacing: "3px", marginBottom: "6px" }}>
                ◆ DECISION NODE
              </div>
            )}

            {/* Node */}
            <div
              onClick={() => setActive(active === step.id ? null : step.id)}
              style={{
                ...shapeStyle(step.shape, step.color),
                width: step.shape === "decision" ? "88%" : "100%",
                padding: "18px 24px",
                cursor: "pointer",
                transition: "all 0.2s ease",
                boxShadow: active === step.id ? `0 0 24px ${step.color}44` : "none",
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = `0 0 24px ${step.color}44`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = active === step.id ? `0 0 24px ${step.color}44` : "none";
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                {/* Icon */}
                <div
                  style={{
                    width: "38px",
                    height: "38px",
                    borderRadius: "50%",
                    border: `2px solid ${step.color}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "16px",
                    color: step.color,
                    flexShrink: 0,
                    background: `${step.color}18`,
                  }}
                >
                  {step.icon}
                </div>
                {/* Text */}
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "10px" }}>
                    <span style={{ color: step.color, fontSize: "10px", letterSpacing: "2px" }}>
                      {step.sublabel}
                    </span>
                    <span style={{ color: "#ffffff", fontSize: "13px", fontWeight: 700, letterSpacing: "2px" }}>
                      {step.label}
                    </span>
                  </div>
                  <div style={{ color: "#ffffffaa", fontSize: "12px", marginTop: "3px", lineHeight: 1.4 }}>
                    {step.desc}
                  </div>
                </div>
                <div style={{ color: "#ffffff30", fontSize: "10px" }}>
                  {active === step.id ? "▲" : "▼"}
                </div>
              </div>

              {/* Expandable code */}
              {active === step.id && (
                <div
                  style={{
                    marginTop: "14px",
                    padding: "12px 14px",
                    background: "#ffffff08",
                    borderRadius: "6px",
                    borderLeft: `3px solid ${step.color}`,
                    color: step.color,
                    fontSize: "11px",
                    letterSpacing: "0.5px",
                    lineHeight: 1.6,
                    fontFamily: "'Courier New', monospace",
                  }}
                >
                  {step.code}
                </div>
              )}
            </div>

            {/* Connector arrow */}
            {idx < steps.length - 1 && (
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", margin: "0" }}>
                {/* Loop back arrow for steps 4→2 */}
                {idx === 4 && (
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "4px 0" }}>
                    <div
                      style={{
                        width: "80px",
                        height: "1px",
                        background: "#ffffff20",
                        position: "relative",
                      }}
                    />
                    <span style={{ color: "#ffffff30", fontSize: "9px", letterSpacing: "2px" }}>
                      IF UNCOVERED ≠ ∅ → LOOP
                    </span>
                    <div style={{ width: "80px", height: "1px", background: "#ffffff20" }} />
                  </div>
                )}
                {/* Main arrow */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "6px 0" }}>
                  <div style={{ width: "1px", height: "18px", background: "#ffffff25" }} />
                  <div
                    style={{
                      width: 0,
                      height: 0,
                      borderLeft: "5px solid transparent",
                      borderRight: "5px solid transparent",
                      borderTop: "7px solid #ffffff25",
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div
        style={{
          marginTop: "48px",
          display: "flex",
          gap: "24px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {[
          { shape: "terminal", label: "Terminal" },
          { shape: "process", label: "Process" },
          { shape: "decision", label: "Decision" },
        ].map(({ shape, label }) => (
          <div key={shape} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div
              style={{
                width: "28px",
                height: "16px",
                border: "1.5px solid #ffffff50",
                borderRadius: shape === "terminal" ? "999px" : shape === "decision" ? "4px" : "3px",
                background: "#ffffff08",
              }}
            />
            <span style={{ color: "#ffffff50", fontSize: "10px", letterSpacing: "2px" }}>{label}</span>
          </div>
        ))}
        <div style={{ color: "#ffffff20", fontSize: "10px", letterSpacing: "2px", alignSelf: "center" }}>
          · CLICK NODES TO EXPAND CODE
        </div>
      </div>
    </div>
  );
}