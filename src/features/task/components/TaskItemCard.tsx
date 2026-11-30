"use client";

import React, { useOptimistic, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Checkbox } from "@base-ui/react/checkbox";
import { Menu } from "@base-ui/react/menu";
import { Check, Clock, Ellipsis } from "lucide-react";
import { twJoin } from "tailwind-merge";
import Swal from "sweetalert2";
import { archiveTask, updateTaskCompletion } from "@/src/actions/task.action";
import { formatDate } from "@/src/lib/format/date";
import { TaskListModel } from "@/src/schema/task.schema";
import { ModuleCardProps } from "@/src/type/data-table";

// Keys are lowercase category titles. Other categories use the fallback.
const categoryBadgeClass: Record<string, string> = {
  finance: "bg-teal-500/25 text-teal-200",
  work: "bg-indigo-500/30 text-indigo-200",
  personal: "bg-blue-500/30 text-blue-200",
};
const fallbackBadgeClass = "bg-violet-500/25 text-violet-200";

const menuItemClass =
  "cursor-pointer rounded-md px-3 py-2 text-sm outline-none data-highlighted:bg-accent";

function showError(text: string) {
  Swal.fire({ title: "Error", text, icon: "error" });
}

function TaskItemCard({ data }: ModuleCardProps<TaskListModel>) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  // Ticks the box right away, and rolls back if the server doesn't save it
  const [completed, setCompleted] = useOptimistic(data.completed);

  function handleToggleComplete(checked: boolean) {
    startTransition(async () => {
      setCompleted(checked);
      const res = await updateTaskCompletion(data.id);
      if (!res.success) {
        showError("An error occurred while toggling task completion.");
      }
    });
  }

  // EditModal opens when ?edit=<id> is in the URL
  function handleEdit() {
    const params = new URLSearchParams(searchParams.toString());
    params.set("edit", data.id);
    router.push(`${pathname}?${params}`, { scroll: false });
  }

  async function handleDelete() {
    const { isConfirmed } = await Swal.fire({
      title: "Delete this task?",
      text: data.title,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
    });
    if (!isConfirmed) return;

    startTransition(async () => {
      // Soft delete: the row is archived, not removed
      const res = await archiveTask(data.id);
      if (!res.success) {
        showError("An error occurred while deleting the task.");
      }
    });
  }

  return (
    <li className="card-base mb-2.5 flex items-center gap-4 px-4 py-4 last:mb-0">
      <Checkbox.Root
        checked={completed}
        onCheckedChange={handleToggleComplete}
        disabled={isPending}
        aria-label={`Mark "${data.title}" as completed`}
        className="flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md border-2 border-indigo-300/60 transition-colors data-checked:border-primary data-checked:bg-primary data-disabled:cursor-wait"
      >
        <Checkbox.Indicator>
          <Check size={16} strokeWidth={3} className="text-white" aria-hidden />
        </Checkbox.Indicator>
      </Checkbox.Root>

      <div className="min-w-0 flex-1">
        <p
          className={twJoin(
            "truncate text-[15px] leading-6 font-medium",
            completed && "text-muted-foreground line-through",
          )}
        >
          {data.title}
        </p>
        <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Clock size={14} aria-hidden />
          {data.due_date ? (
            <time dateTime={data.due_date}>
              {formatDate(new Date(data.due_date))}
            </time>
          ) : (
            "No due date"
          )}
        </p>
      </div>

      <span
        className={twJoin(
          "max-w-24 shrink-0 truncate rounded-full px-3 py-1.5 text-xs font-medium",
          categoryBadgeClass[data.category.toLowerCase()] ?? fallbackBadgeClass,
        )}
      >
        {data.category}
      </span>

      <Menu.Root>
        <Menu.Trigger
          aria-label={`Actions for "${data.title}"`}
          className="-mx-1 flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-accent data-popup-open:bg-accent"
        >
          <Ellipsis size={18} strokeWidth={3} aria-hidden />
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner align="end" sideOffset={6} className="z-50">
            <Menu.Popup className="card-base-popover min-w-28 p-1">
              <Menu.Item className={menuItemClass} onClick={handleEdit}>
                Edit
              </Menu.Item>
              <Menu.Item
                className={`${menuItemClass} text-destructive`}
                onClick={handleDelete}
              >
                Delete
              </Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </li>
  );
}

export default TaskItemCard;
