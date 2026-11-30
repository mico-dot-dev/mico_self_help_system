import React from "react";
import { HeaderCardModel } from "@/type/component";
import {
  TrendingUp,
  TrendingDown,
  ArrowUp,
  LucideIcon,
  ArrowDown,
} from "lucide-react";
import IconContainer from "@/src/components/shared/IconContainer";
import { twJoin } from "tailwind-merge";

function HeaderInfoCard({ title, iconInfo, amount, kind }: HeaderCardModel) {
  return (
    <div className="flex flex-row card-base gap-4">
      <div className={twJoin("")}>
        <IconContainer size={"sm"} Icon={iconInfo.Icon} tone={iconInfo.tone} />
      </div>

      <div className="">
        <p className="text-xs text-text-secondary">{title}</p>
        <p className="text-sm font-semibold">{amount}</p>
        <span
          className={twJoin("flex flex-row items-center text-xs w-fit")}
        ></span>
      </div>
    </div>
  );
}

export default HeaderInfoCard;
