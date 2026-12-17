
"use client";

import {
  FiPlus,
  FiTrash2,
  FiArrowUp,
  FiArrowDown,
} from "react-icons/fi";

import { MediaField } from "./MediaField";

const createItem = (order) => ({
  title: "",
  category: "",
  description: "",
  beforeImage: "",
  afterImage: "",
  enabled: true,
  order,
});

export default function BeforeAfterEditor({
  value = [],
  onChange,
  readOnly = false,
}) {
  const items = Array.isArray(value) ? value : [];

  const update = (index, key, val) => {
    onChange(
      items.map((item, i) =>
        i === index ? { ...item, [key]: val } : item
      )
    );
  };

  const add = () => {
    onChange([...items, createItem(items.length + 1)]);
  };

  const remove = (index) => {
    if (!window.confirm("Remove this before/after project?")) return;

    onChange(
      items
        .filter((_, i) => i !== index)
        .map((item, i) => ({ ...item, order: i + 1 }))
    );
  };

  const move = (index, direction) => {
    const next = [...items];
    const target = index + direction;

    if (target < 0 || target >= next.length) return;

    [next[index], next[target]] = [next[target], next[index]];

    onChange(
      next.map((item, i) => ({
        ...item,
        order: i + 1,
      }))
    );
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-[#403d39]">
            Before & after projects
          </h3>
          <p className="mt-1 text-xs text-[#99938b]">
            Manage each transformation separately.
          </p>
        </div>

        {!readOnly && (
          <button
            type="button"
            onClick={add}
            className="flex items-center gap-2 rounded-xl bg-[#c6382b] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#a92d27]"
          >
            <FiPlus />
            Add project
          </button>
        )}
      </div>

      {!items.length && (
        <div className="rounded-xl border border-dashed border-[#dcd8d0] bg-[#faf9f7] p-8 text-center text-sm text-[#85817c]">
          No before/after projects added.
        </div>
      )}

      {items.map((item, index) => (
        <section
          key={item._id || index}
          className="space-y-5 rounded-2xl border border-[#eae8e3] bg-white p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="text-sm font-semibold text-[#252321]">
                Project {index + 1}
              </h4>
              <p className="mt-1 text-xs text-[#99938b]">
                {item.title || "Untitled project"}
              </p>
            </div>

            {!readOnly && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  disabled={index === 0}
                  onClick={() => move(index, -1)}
                  className="rounded-lg p-2 text-[#85817c] hover:bg-[#f5f3ef] disabled:opacity-30"
                  title="Move up"
                >
                  <FiArrowUp />
                </button>

                <button
                  type="button"
                  disabled={index === items.length - 1}
                  onClick={() => move(index, 1)}
                  className="rounded-lg p-2 text-[#85817c] hover:bg-[#f5f3ef] disabled:opacity-30"
                  title="Move down"
                >
                  <FiArrowDown />
                </button>

                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                  title="Remove project"
                >
                  <FiTrash2 />
                </button>
              </div>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2">
              <span className="text-xs font-semibold text-[#625e58]">
                Project title
              </span>
              <input
                value={item.title || ""}
                readOnly={readOnly}
                onChange={(e) =>
                  update(index, "title", e.target.value)
                }
                className="w-full rounded-xl border border-[#eae8e3] px-4 py-3 text-sm outline-none focus:border-[#c6382b] read-only:bg-[#f6f5f2]"
              />
            </label>

            <label className="space-y-2">
              <span className="text-xs font-semibold text-[#625e58]">
                Category
              </span>
              <input
                value={item.category || ""}
                readOnly={readOnly}
                onChange={(e) =>
                  update(index, "category", e.target.value)
                }
                className="w-full rounded-xl border border-[#eae8e3] px-4 py-3 text-sm outline-none focus:border-[#c6382b] read-only:bg-[#f6f5f2]"
              />
            </label>
          </div>

          <label className="block space-y-2">
            <span className="text-xs font-semibold text-[#625e58]">
              Description
            </span>
            <textarea
              rows={3}
              value={item.description || ""}
              readOnly={readOnly}
              onChange={(e) =>
                update(index, "description", e.target.value)
              }
              className="w-full rounded-xl border border-[#eae8e3] px-4 py-3 text-sm leading-6 outline-none focus:border-[#c6382b] read-only:bg-[#f6f5f2]"
            />
          </label>

          <div className="grid gap-5 lg:grid-cols-2">
            <MediaField
              label="Before image"
              value={item.beforeImage || ""}
              readOnly={readOnly}
              onChange={(v) => update(index, "beforeImage", v)}
            />

            <MediaField
              label="After image"
              value={item.afterImage || ""}
              readOnly={readOnly}
              onChange={(v) => update(index, "afterImage", v)}
            />
          </div>

          <label className="flex items-center justify-between rounded-xl border border-[#eae8e3] p-4">
            <span className="text-sm font-medium text-[#403d39]">
              Project enabled
            </span>
            <input
              type="checkbox"
              checked={item.enabled !== false}
              disabled={readOnly}
              onChange={(e) =>
                update(index, "enabled", e.target.checked)
              }
              className="h-4 w-4 accent-[#c6382b]"
            />
          </label>
        </section>
      ))}
    </div>
  );
}
