import React, { useState, useEffect, useMemo } from 'react';
import { CategoryInfo, GraphData } from '../types';
import { api } from '../services/api';
import { LEVEL_LABELS } from '../data/categories';
import { ArrowRight, Network, Sparkles, Loader2 } from 'lucide-react';

interface KnowledgeGraphViewProps {
  categories: CategoryInfo[];
  onSelectConcept: (id: string) => void;
  completedIds: string[];
}

export const KnowledgeGraphView: React.FC<KnowledgeGraphViewProps> = ({
  categories,
  onSelectConcept,
  completedIds,
}) => {
  const [graph, setGraph] = useState<GraphData | null>(null);
  const [activeId, setActiveId] = useState<string>('api-rest-api');

  useEffect(() => {
    api.getGraph().then((g) => {
      setGraph(g);
      if (g.nodes.length > 0 && !g.nodes.some((n) => n.id === 'api-rest-api')) {
        setActiveId(g.nodes[0].id);
      }
    });
  }, []);

  const layout = useMemo(() => {
    if (!graph) return null;
    const cx = 460;
    const cy = 320;
    const nodes: Array<{
      id: string;
      title: string;
      shortTitle: string;
      summary: string;
      level: 'baslangic' | 'orta' | 'ileri';
      simulationId?: string;
      x: number;
      y: number;
      color: string;
      categoryName: string;
    }> = [];

    categories.forEach((cat, catIdx) => {
      const catAngle = (catIdx / Math.max(categories.length, 1)) * Math.PI * 2 - Math.PI / 2;
      const clusterX = cx + Math.cos(catAngle) * 215;
      const clusterY = cy + Math.sin(catAngle) * 185;
      const items = graph.nodes.filter((n) => n.category === cat.id);

      items.forEach((node, idx) => {
        const subAngle = (idx / Math.max(items.length, 1)) * Math.PI * 2;
        const r = 42 + (idx % 2) * 24;
        nodes.push({
          ...node,
          x: clusterX + Math.cos(subAngle) * r,
          y: clusterY + Math.sin(subAngle) * r,
        });
      });
    });

    const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));
    return { nodes, nodeMap, edges: graph.edges.filter((e) => nodeMap[e.from] && nodeMap[e.to]) };
  }, [graph, categories]);

  if (!layout) {
    return (
      <div className="py-24 flex flex-col items-center justify-center gap-3 text-slate-500">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
        <span className="text-sm font-mono">GET /api/graph yükleniyor...</span>
      </div>
    );
  }

  const activeNode = layout.nodeMap[activeId] || layout.nodes[0];
  const neighborIds = layout.edges
    .filter((e) => e.from === activeNode.id || e.to === activeNode.id)
    .map((e) => (e.from === activeNode.id ? e.to : e.from));
  const connectedSet = new Set([activeNode.id, ...neighborIds]);

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            <Network className="w-4 h-4" /> İnteraktif Bilgi Ağı (GET /api/graph)
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            Kavram İlişki Haritası ({layout.nodes.length} Kavram)
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Herhangi bir kavrama tıklayarak yazılım dünyasındaki tüm doğrudan bağlantılarını keşfedin.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-3 overflow-hidden shadow-sm">
          <svg viewBox="0 0 920 640" className="w-full h-auto select-none">
            {layout.edges.map((e) => {
              const a = layout.nodeMap[e.from];
              const b = layout.nodeMap[e.to];
              const isHighlighted = e.from === activeNode.id || e.to === activeNode.id;
              return (
                <line
                  key={`${e.from}-${e.to}`}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={isHighlighted ? '#6366f1' : '#94a3b8'}
                  strokeOpacity={isHighlighted ? 0.9 : 0.14}
                  strokeWidth={isHighlighted ? 2.4 : 1}
                />
              );
            })}

            {layout.nodes.map((n) => {
              const isActive = n.id === activeNode.id;
              const isNeighbor = connectedSet.has(n.id);
              const isDone = completedIds.includes(n.id);
              return (
                <g
                  key={n.id}
                  className="cursor-pointer transition-opacity"
                  onClick={() => setActiveId(n.id)}
                  opacity={isNeighbor ? 1 : 0.42}
                >
                  {isActive && <circle cx={n.x} cy={n.y} r={18} fill={n.color} fillOpacity={0.22} />}
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={isActive ? 10 : isNeighbor ? 7.5 : 5.5}
                    fill={n.color}
                    stroke={isDone ? '#10b981' : '#ffffff'}
                    strokeWidth={isActive ? 3 : isDone ? 2.2 : 1.5}
                  />
                  {isNeighbor && (
                    <text
                      x={n.x}
                      y={n.y - 13}
                      textAnchor="middle"
                      className="fill-slate-800 dark:fill-slate-100 text-[10px] font-bold pointer-events-none"
                    >
                      {n.shortTitle}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>

          <div className="flex flex-wrap gap-2 px-3 pt-2 pb-1 border-t border-slate-100 dark:border-slate-800">
            {categories.map((cat) => (
              <span key={cat.id} className="inline-flex items-center gap-1.5 text-[11px] text-slate-600 dark:text-slate-400">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                {cat.shortName}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between space-y-5 shadow-sm">
          <div className="space-y-4">
            <div>
              <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                Seçili Kavram • {LEVEL_LABELS[activeNode.level]}
              </span>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">
                {activeNode.title}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                {activeNode.summary}
              </p>
            </div>

            {activeNode.simulationId && (
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-indigo-500/15 text-indigo-700 dark:text-indigo-300">
                <Sparkles className="w-3.5 h-3.5" /> Bu kavramda interaktif simülasyon var!
              </div>
            )}

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Bağlantılı Kavramlar ({neighborIds.length})
              </div>
              <div className="space-y-1.5">
                {neighborIds.map((nid) => {
                  const rel = layout.nodeMap[nid];
                  if (!rel) return null;
                  return (
                    <button
                      key={nid}
                      onClick={() => setActiveId(nid)}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950/70 hover:bg-indigo-50 dark:hover:bg-indigo-500/10 border border-slate-200 dark:border-slate-800 text-left text-xs font-semibold transition"
                    >
                      <span>{rel.shortTitle}</span>
                      <span className="text-indigo-500">Odaklan →</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <button
            onClick={() => onSelectConcept(activeNode.id)}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold transition shadow-sm"
          >
            Kavram Dersini Aç
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
