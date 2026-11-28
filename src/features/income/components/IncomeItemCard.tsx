"use client";

import React from "react";
import { Menu } from "@base-ui/react/menu";
import { ArrowUpRight, Ellipsis } from "lucide-react";
import IconContainer from "@/src/components/shared/IconContainer";
import { formatToPesoCompact } from "@/src/lib/format/currency";
import { formatDate } from "@/src/lib/format/date";
import { incomeListModel } from "@/src/schema/income.schema";
import { ModuleCardProps } from "@/src/type/data-table";

const menuItemClass =
  "cursor-pointer rounded-md px-3 py-2 text-sm outline-none data-highlighted:bg-accent";

function IncomeItemCard({ data }: ModuleCardProps<incomeListModel>) {
  const amount = formatToPesoCompact.format(data.amount);
  const date = formatDate(data.dateObtained);

  return (
    <li className="card-base mb-2 flex items-center px-4 py-4 last:mb-0">
      <IconContainer
        Icon={ArrowUpRight}
        size="md"
        shape="pill"
        className="bg-teal-600 p-2.5 text-white"
        iconClassName="stroke-[2.5]"
      />

      <div className="ml-3 shrink-0 pr-3 min-[380px]:ml-5 min-[380px]:w-34 min-[380px]:pr-0">
        <p className="truncate text-[17px] leading-6 font-semibold">{amount}</p>
        <time
          dateTime={data.dateObtained.toISOString()}
          className="block text-sm text-muted-foreground"
        >
          {date}
        </time>
      </div>

      <div className="min-w-0 flex-1">
        <span className="inline-block max-w-full truncate rounded-full bg-secondary px-3 py-1.5 align-middle text-xs text-secondary-foreground">
          {data.fromJob ? "Job" : "Given"}
        </span>
      </div>

      <Menu.Root>
        <Menu.Trigger
          aria-label={`Actions for ${amount} on ${date}`}
          className="ml-2 flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-indigo-600/50 bg-indigo-600/15 transition-colors hover:bg-indigo-600/30 data-popup-open:bg-indigo-600/30"
        >
          <Ellipsis size={18} strokeWidth={3} aria-hidden />
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner align="end" sideOffset={6} className="z-50">
            <Menu.Popup className="card-base-popover min-w-28 p-1">
              {/* TODO: connect once edit/delete actions exist for income */}
              <Menu.Item className={menuItemClass}>Edit</Menu.Item>
              <Menu.Item className={`${menuItemClass} text-destructive`}>
                Delete
              </Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </li>
  );
}

export default IncomeItemCard;
