import React from "react";
import AddButton from "@/src/components/shared/AddButton";
import TaskInfoCard from "@/features/task/components/HeaderInfoCard";
import { HeaderCardModel } from "@/src/type/component";
import { Check, Clock, CircleAlert, CalendarRange } from "lucide-react";

function TaskHeader() {
  const cardInfo: HeaderCardModel[] = [
    {
      kind: "trend",
      title: "Completed",
      iconInfo: {
        Icon: Check,
        tone: "green",
      },
      amount: 8,
      status: "up",
      statsData: 0,
    },
    {
      kind: "trend",
      title: "Pending",
      iconInfo: {
        Icon: Clock,
        tone: "violet",
      },

      amount: 5,
      status: "down",
      statsData: 17,
    },
    {
      kind: "trend",
      title: "Overdue",
      iconInfo: {
        Icon: CircleAlert,
        tone: "red",
      },

      amount: 50,
      status: "down",
      statsData: 2,
    },
    {
      kind: "trend",
      title: "Total Task",
      iconInfo: {
        Icon: CalendarRange,
        tone: "blue",
      },

      amount: 25,
      status: "up",
      statsData: 15,
    },
  ];

  return (
    <div>
      {" "}
      <div className="flex flex-col justify-between">
        <p className="text-xl font-semibold text-text-primary">Tasks</p>
        <p className="text-sm font-extralight text-text-secondary">
          Here's what's happening with your task today
        </p>
      </div>
      <div className="grid grid-cols-2 grid-rows-2 gap-3 lg:grid-cols-4 lg:grid-rows-1">
        {/* {cardInfo.map((info, i) => {
          return <></>;
          // return <TaskInfoCard key={i} {...info} />;
        })} */}
        {/* <div className="card-base col-span-2 p-3">
          <p>Focus Mode</p>
        </div> */}
      </div>
    </div>
  );
}

export default TaskHeader;
