"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Copy,
  CornerDownLeft,
  Download,
  FolderGit2,
  Github,
  Hash,
  Linkedin,
  Search,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { navItems, profile, projects } from "../data";
import { showToast } from "./Effects";

type Item = {
  label: string;
  group: string;
  icon: LucideIcon;
  run: () => void;
};

function goTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  history.replaceState(null, "", `#${id}`);
}

function openTab(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<Item[]>(
    () => [
      ...navItems.map((item) => ({
        label: item.label,
        group: "Go to",
        icon: Hash,
        run: () => goTo(item.id),
      })),
      ...projects.map((project) => ({
        label: project.title,
        group: "Projects",
        icon: FolderGit2,
        run: () => openTab(project.live ?? project.repo),
      })),
      {
        label: "Copy email address",
        group: "Actions",
        icon: Copy,
        run: () => {
          navigator.clipboard
            .writeText(profile.email)
            .then(() => showToast("Email copied to clipboard"))
            .catch(() => showToast(profile.email));
        },
      },
      {
        label: "Download CV",
        group: "Actions",
        icon: Download,
        run: () => {
          const link = document.createElement("a");
          link.href = profile.cv;
          link.download = "";
          link.click();
        },
      },
      {
        label: "Open GitHub",
        group: "Actions",
        icon: Github,
        run: () => openTab(profile.github),
      },
      {
        label: "Open LinkedIn",
        group: "Actions",
        icon: Linkedin,
        run: () => openTab(profile.linkedin),
      },
    ],
    []
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    const onOpen = () => setOpen(true);

    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelected(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => setSelected(0), [query]);

  const runItem = (item: Item | undefined) => {
    if (!item) return;
    setOpen(false);
    item.run();
  };

  const onInputKey = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelected((i) => Math.min(i + 1, results.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelected((i) => Math.max(i - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      runItem(results[selected]);
    } else if (event.key === "Escape") {
      setOpen(false);
    }
  };

  let lastGroup = "";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="palette-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={() => setOpen(false)}
        >
          <motion.div
            className="palette"
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            initial={{ opacity: 0, y: -20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="palette-search">
              <Search size={16} />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={onInputKey}
                placeholder="Jump to a section, open a project…"
                aria-label="Search commands"
              />
              <kbd>Esc</kbd>
            </div>

            <ul className="palette-list" role="listbox">
              {results.length === 0 && (
                <li className="palette-empty">No results for “{query}”</li>
              )}

              {results.map((item, index) => {
                const showGroup = item.group !== lastGroup;
                lastGroup = item.group;
                const Icon = item.icon;
                return (
                  <li key={`${item.group}-${item.label}`} role="presentation">
                    {showGroup && (
                      <p className="palette-group">{item.group}</p>
                    )}
                    <button
                      role="option"
                      aria-selected={index === selected}
                      className={`palette-item ${
                        index === selected ? "selected" : ""
                      }`}
                      onMouseEnter={() => setSelected(index)}
                      onClick={() => runItem(item)}
                    >
                      <Icon size={15} />
                      <span>{item.label}</span>
                      {index === selected && <CornerDownLeft size={13} />}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="palette-footer">
              <span>
                <kbd>↑</kbd>
                <kbd>↓</kbd> navigate
              </span>
              <span>
                <kbd>Enter</kbd> select
              </span>
              <span>
                <kbd>Ctrl</kbd>
                <kbd>K</kbd> toggle
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
