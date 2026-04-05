import React from "react";
import { Menu, Moon, Search, Settings, Sun, User } from "lucide-react";
import Link from "next/link";
import { useAppDispatch, useAppSelector } from "@/app/redux";
import { setIsDarkMode, setIsSidebarCollapsed } from "@/state";
import { useGetAuthUserQuery } from "@/state/api";
import { useAuth } from "@/app/authProvider";
import Image from "next/image";

const Navbar = () => {
  const dispatch = useAppDispatch();
  const isSidebarCollapsed = useAppSelector(
    (state) => state.global.isSidebarCollapsed,
  );
  const isDarkMode = useAppSelector((state) => state.global.isDarkMode);

  const { data: currentUser } = useGetAuthUserQuery({});
  const { signOut } = useAuth();

  const handleSignOut = async () => {
    try {
      signOut();
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  if (!currentUser) return null;
  const currentUserDetails = currentUser?.userDetails;

  return (
    <div className="sticky top-0 z-30 flex items-center justify-between border-b border-gray-100 bg-white/80 px-6 py-4 backdrop-blur-md dark:border-gray-800 dark:bg-black/80">
      {/* Search Bar */}
      <div className="flex items-center gap-6">
        {isSidebarCollapsed && (
          <button
            onClick={() => dispatch(setIsSidebarCollapsed(!isSidebarCollapsed))}
            className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <Menu className="h-6 w-6 dark:text-gray-300" />
          </button>
        )}
        <div className="group relative flex items-center">
          <Search className="absolute left-3 h-4 w-4 text-gray-400 group-focus-within:text-blue-500" />
          <input
            className="w-[200px] rounded-full border-none bg-gray-100/50 py-2 pl-10 pr-4 text-sm placeholder-gray-500 outline-none ring-blue-500/20 transition focus:bg-white focus:ring-4 dark:bg-gray-800/50 dark:text-white dark:focus:bg-gray-800"
            type="search"
            placeholder="Search projects..."
          />
        </div>
      </div>

      {/* Icons */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => dispatch(setIsDarkMode(!isDarkMode))}
          className="rounded-full p-2.5 text-gray-500 transition hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200"
        >
          {isDarkMode ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Moon className="h-5 w-5" />
          )}
        </button>
        <Link
          href="/settings"
          className="rounded-full p-2.5 text-gray-500 transition hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200"
        >
          <Settings className="h-5 w-5" />
        </Link>
        <div className="mx-2 h-6 w-px bg-gray-200 dark:bg-gray-800"></div>
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-end mr-1">
            <span className="text-xs font-semibold text-gray-700 dark:text-gray-200">
              {currentUserDetails?.username}
            </span>
            <span className="text-[10px] text-gray-500">Administrator</span>
          </div>
          <div className="h-9 w-9 overflow-hidden rounded-full ring-2 ring-gray-100 dark:ring-gray-800">
            {!!currentUserDetails?.profilePictureUrl ? (
              <Image
                src={currentUserDetails.profilePictureUrl.startsWith("http") ? currentUserDetails.profilePictureUrl : `/${currentUserDetails.profilePictureUrl}`}
                alt={currentUserDetails?.username || "User Profile Picture"}
                width={100}
                height={100}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400">
                <User size={20} />
              </div>
            )}
          </div>
          <button
            className="ml-2 hidden rounded-lg bg-red-50 px-4 py-2 text-xs font-bold text-red-600 transition hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/30 md:block"
            onClick={handleSignOut}
          >
            Sign out
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
