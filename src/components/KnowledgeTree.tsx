"use client";

export interface TreeNode {
  label: string;
  children?: TreeNode[];
  highlight?: boolean;
}

interface KnowledgeTreeProps {
  title: string;
  nodes: TreeNode[];
}

function TreeNodeItem({ node, depth }: { node: TreeNode; depth: number }) {
  return (
    <div className="relative" style={{ paddingLeft: depth > 0 ? "1.5rem" : 0 }}>
      {depth > 0 && (
        <span
          className="absolute left-0 top-0 bottom-0 w-px bg-slate-300"
          style={{ left: "0" }}
        />
      )}
      <div
        className={`flex items-start gap-2 py-1.5 ${
          node.highlight
            ? "bg-brand-50 text-brand-800 rounded-lg px-2 -mx-2 font-medium"
            : "text-slate-700"
        }`}
      >
        <span
          className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
            node.highlight ? "bg-brand-500" : "bg-slate-400"
          }`}
        />
        <span className="text-sm leading-relaxed">{node.label}</span>
      </div>
      {node.children && node.children.length > 0 && (
        <div className="ml-1 border-l border-slate-200 pl-3">
          {node.children.map((child, i) => (
            <TreeNodeItem key={i} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function KnowledgeTree({ title, nodes }: KnowledgeTreeProps) {
  return (
    <div className="card">
      <h3 className="section-title mb-3">{title}</h3>
      <div className="space-y-0">
        {nodes.map((node, i) => (
          <TreeNodeItem key={i} node={node} depth={0} />
        ))}
      </div>
    </div>
  );
}
