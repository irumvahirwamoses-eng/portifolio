import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronRight, FileCode2, Folder, GitBranch, Layers3, Server, Workflow } from 'lucide-react';
import { architectures, type ArchNode, type NodeKind } from '@/data/architecture';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { cn } from '@/lib/utils';

const kindIcons: Record<NodeKind, typeof Folder> = {
  folder: Folder,
  service: Server,
  file: FileCode2,
  data: Layers3,
  infra: GitBranch,
  flow: Workflow,
};

function TreeItem({
  node,
  depth,
  expanded,
  selected,
  onToggle,
  onSelect,
}: {
  node: ArchNode;
  depth: number;
  expanded: Set<string>;
  selected: string;
  onToggle: (id: string) => void;
  onSelect: (node: ArchNode) => void;
}) {
  const hasChildren = Boolean(node.children?.length);
  const isOpen = expanded.has(node.id);
  const Icon = kindIcons[node.kind];

  return (
    <li>
      <button
        type="button"
        className={cn('tree__item', selected === node.id && 'tree__item--active')}
        style={{ paddingLeft: `${12 + depth * 18}px` }}
        onClick={() => {
          onSelect(node);
          if (hasChildren) onToggle(node.id);
        }}
        aria-expanded={hasChildren ? isOpen : undefined}
      >
        <span className={cn('tree__chevron', isOpen && 'tree__chevron--open')} aria-hidden="true">
          {hasChildren ? <ChevronRight size={13} /> : <span />}
        </span>
        <Icon size={15} aria-hidden="true" />
        <span className="tree__label">{node.label}</span>
        {node.tech && <span className="tree__tech">{node.tech}</span>}
      </button>
      <AnimatePresence initial={false}>
        {hasChildren && isOpen && (
          <motion.ul
            className="tree__children"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {node.children?.map((child) => (
              <TreeItem
                key={child.id}
                node={child}
                depth={depth + 1}
                expanded={expanded}
                selected={selected}
                onToggle={onToggle}
                onSelect={onSelect}
              />
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
}

export function ArchitectureExplorer() {
  const [projectIndex, setProjectIndex] = useState(0);
  const [expanded, setExpanded] = useState<Set<string>>(new Set(['isomero', 'client', 'server']));
  const [selected, setSelected] = useState<ArchNode>(architectures[0].root);
  const architecture = architectures[projectIndex];

  useEffect(() => {
    setExpanded(new Set([architecture.root.id]));
    setSelected(architecture.root);
  }, [architecture]);

  const toggle = (id: string) =>
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <section className="section architecture" id="architecture" aria-labelledby="architecture-title">
      <div className="container">
        <SectionHeading
          eyebrow="06 / Under the hood"
          title={
            <span id="architecture-title">
              See how the systems <span className="text-accent">fit together.</span>
            </span>
          }
          description="Explore a simplified architecture of selected projects — layers, services and the decisions behind them."
        />

        <div className="architecture__tabs" role="tablist" aria-label="Project architecture">
          {architectures.map((item, index) => (
            <button
              key={item.project}
              type="button"
              role="tab"
              aria-selected={projectIndex === index}
              className={cn('architecture__tab', projectIndex === index && 'architecture__tab--active')}
              onClick={() => setProjectIndex(index)}
            >
              {item.project}
            </button>
          ))}
        </div>

        <div className="architecture__layout card-surface">
          <div className="architecture__tree-panel">
            <div className="architecture__panel-head">
              <span className="mini-label">File tree</span>
              <span className="architecture__hint">Click to expand</span>
            </div>
            <ul className="tree" role="tree" aria-label={`${architecture.project} architecture`}>
              <TreeItem
                node={architecture.root}
                depth={0}
                expanded={expanded}
                selected={selected.id}
                onToggle={toggle}
                onSelect={setSelected}
              />
            </ul>
          </div>

          <div className="architecture__detail">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${architecture.project}-${selected.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24 }}
              >
                <span className="mini-label">{architecture.headline}</span>
                <h3>{selected.label}</h3>
                <p>{selected.detail}</p>
                {selected.tech && <span className="architecture__tech">{selected.tech}</span>}
              </motion.div>
            </AnimatePresence>

            <div className="architecture__summary">
              <span className="mini-label">System overview</span>
              <p>{architecture.summary}</p>
              <div className="architecture__layers">
                {architecture.layers.map((layer, index) => (
                  <span key={layer}>
                    <i>0{index + 1}</i>
                    {layer}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
