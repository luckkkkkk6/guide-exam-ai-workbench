"use client";

interface MindmapProps {
  center: string;
  branches: string[];
}

export default function Mindmap({ center, branches }: MindmapProps) {
  const width = 360;
  const height = 320;
  const cx = width / 2;
  const cy = height / 2;
  const radius = 120;

  const positions = branches.map((_, i) => {
    const angle = (i / branches.length) * Math.PI * 2 - Math.PI / 2;
    return {
      x: cx + Math.cos(angle) * radius,
      y: cy + Math.sin(angle) * radius,
    };
  });

  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full max-w-sm"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* 连线 */}
        {positions.map((pos, i) => (
          <path
            key={`line-${i}`}
            d={`M ${cx} ${cy} C ${(cx + pos.x) / 2} ${cy}, ${(cx + pos.x) / 2} ${pos.y}, ${pos.x} ${pos.y}`}
            className="mindmap-line"
          />
        ))}

        {/* 分支节点 */}
        {positions.map((pos, i) => {
          const label = branches[i];
          const labelWidth = label.length * 14 + 16;
          return (
            <g key={`branch-${i}`}>
              <rect
                x={pos.x - labelWidth / 2}
                y={pos.y - 16}
                width={labelWidth}
                height={32}
                rx={16}
                className="fill-brand-100 stroke-brand-300"
                strokeWidth={1}
              />
              <text
                x={pos.x}
                y={pos.y + 5}
                textAnchor="middle"
                className="fill-brand-800"
                style={{ fontSize: 12 }}
              >
                {label}
              </text>
            </g>
          );
        })}

        {/* 中心节点 */}
        <rect
          x={cx - 60}
          y={cy - 20}
          width={120}
          height={40}
          rx={20}
          className="fill-brand-600"
        />
        <text
          x={cx}
          y={cy + 5}
          textAnchor="middle"
          className="fill-white font-semibold"
          style={{ fontSize: 13 }}
        >
          {center}
        </text>
      </svg>
    </div>
  );
}
