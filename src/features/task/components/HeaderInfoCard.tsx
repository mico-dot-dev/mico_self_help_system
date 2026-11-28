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
  // let TrendingIcon: LucideIcon = TrendingDown;
  let trendColor = "text-[#ef4444]";

  // // Make it green under these specific conditions:
  // if (status === "down" && title === "Overdue") {
  //   trendColor = "text-[#22c55e]";
  //   TrendingIcon = TrendingUp;
  // } else if (status === "up" && title !== "Overdue") {
  //   trendColor = "text-[#22c55e]";
  //   TrendingIcon = TrendingUp;
  // }
  return (
    <div className="flex flex-row card-base ">
      <div className={twJoin("")}>
        <IconContainer size={"sm"} Icon={iconInfo.Icon} tone={iconInfo.tone} />
      </div>

      <div className="">
        <p className="text-xs">{title}</p>
        <p className="text-sm font-semibold">{amount}</p>
        <span
          className={twJoin(
            "flex flex-row items-center text-xs w-fit",
            trendColor,
          )}
        ></span>
      </div>
    </div>
  );
}

export default HeaderInfoCard;
