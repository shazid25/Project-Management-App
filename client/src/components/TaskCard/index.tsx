import { Task } from "@/state/api";
import { format } from "date-fns";
import { User } from "lucide-react";
import Image from "next/image";
import React from "react";

type Props = {
  task: Task;
};

const TaskCard = ({ task }: Props) => {
  return (
    <div className="mb-4 overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all hover:shadow-md dark:border-gray-800 dark:bg-dark-secondary dark:text-white">
      {task.attachments && task.attachments.length > 0 && (
        <div className="relative h-48 w-full overflow-hidden">
          <Image
            src={task.attachments[0].fileURL.startsWith("http") ? task.attachments[0].fileURL : `/${task.attachments[0].fileURL}`}
            alt={task.attachments[0].fileName}
            fill
            className="object-cover"
          />
        </div>
      )}
      <div className="p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold tracking-wider text-blue-600 uppercase dark:text-blue-400">
            {task.priority || "No Priority"}
          </span>
          <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-bold text-gray-500 dark:bg-gray-800 dark:text-gray-400">
            ID: {task.id}
          </span>
        </div>
        <h3 className="mb-2 text-lg font-bold text-gray-800 dark:text-white">
          {task.title}
        </h3>
        <p className="mb-4 text-sm text-gray-600 line-clamp-2 dark:text-gray-400">
          {task.description || "No description provided"}
        </p>
        
        <div className="grid grid-cols-2 gap-4 border-t border-gray-50 pt-4 dark:border-gray-800">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-tight text-gray-400">Status</p>
            <p className="text-sm font-medium">{task.status}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-tight text-gray-400">Assignee</p>
            <p className="text-sm font-medium">{task.assignee?.username || "Unassigned"}</p>
          </div>
        </div>
        
        <div className="mt-4 flex items-center justify-between border-t border-gray-50 pt-4 dark:border-gray-800">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
              {task.author?.profilePictureUrl ? (
                <Image
                  src={task.author.profilePictureUrl.startsWith("http") ? task.author.profilePictureUrl : `/${task.author.profilePictureUrl}`}
                  alt={task.author.username}
                  width={24}
                  height={24}
                  className="h-full w-full object-cover"
                />
              ) : (
                <User size={12} className="m-auto mt-1" />
              )}
            </div>
            <span className="text-xs text-gray-500">By {task.author?.username}</span>
          </div>
          <p className="text-[10px] font-medium text-gray-400">
            {task.dueDate ? format(new Date(task.dueDate), "MMM d") : "No due date"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
