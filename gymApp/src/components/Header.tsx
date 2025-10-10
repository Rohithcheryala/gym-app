// gymApp/src/components/Header.tsx
import { Dumbbell, Menu, LogOut } from "lucide-react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import { Button } from "./ui/button";

const HeaderBar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/loginPage", { replace: true });
  };

  return (
    <header className="flex justify-between items-center sticky gap-5 top-0 w-full h-16 shadow-xl bg-white z-10 px-4 sm:px-5 md:px-20 lg:px-35">
      {/* Icon & Logo */}
      <Link to="/">
        <div className="max-w-sm flex items-center shrink-0 gap-2">
          <Dumbbell className="h-10 w-10 bg-orange-600 p-1 rounded-md text-white" />
          <div>
            <h1 className="font-bold xl:text-xl">FitTrack Pro</h1>
            <p className="text-sm">MemberShip Management</p>
          </div>
        </div>
      </Link>

      {/* NavBar - Desktop */}
      <nav className="md:flex hidden gap-1 items-center">
        {[
          { to: "/dashboard", label: "Dashboard" },
          { to: "/members", label: "Members" },
          { to: "/reminders", label: "Reminders" },
          { to: "/settings", label: "Settings" },
        ].map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              isActive
                ? "bg-orange-100 px-5 py-2 rounded-lg border border-orange-200"
                : "px-5 py-2 rounded-lg border border-transparent transition-all hover:bg-gray-200 duration-300"
            }
          >
            {label}
          </NavLink>
        ))}
        
        {/* Logout Button - Desktop */}
        <Button
          onClick={handleLogout}
          variant="outline"
          className="ml-2 border-orange-500 text-orange-600 cursor-pointer hover:bg-orange-50"
        >
          <LogOut className="h-4 w-4 mr-2" />
          Logout
        </Button>
      </nav>

      {/* Mobile burger menu */}
      <div className="md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <button className="p-2 rounded-lg transition-all hover:bg-gray-200 duration-300">
              <Menu className="cursor-pointer" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-60 p-4">
            <SheetHeader>
              <SheetTitle className="text-center font-bold text-2xl">
                FitTrack Pro
              </SheetTitle>
              <SheetDescription className="text-center">
                Take back your capacity
              </SheetDescription>
            </SheetHeader>

            {/* Navbar in sheet slidebar */}
            <nav className="flex flex-col items-center text-center gap-4 p-4">
              {[
                { to: "/dashboard", label: "Dashboard" },
                { to: "/members", label: "Members" },
                { to: "/reminders", label: "Reminders" },
                { to: "/settings", label: "Settings" },
              ].map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    isActive
                      ? "bg-orange-100 w-full px-5 py-2 rounded-lg border border-orange-200"
                      : "px-5 py-2 w-full rounded-lg border border-transparent transition-all hover:bg-gray-200 duration-300"
                  }
                >
                  {label}
                </NavLink>
              ))}

              {/* Logout Button - Mobile */}
              <Button
                onClick={handleLogout}
                variant="outline"
                className="w-full mt-4 border-orange-500 text-orange-600 hover:bg-orange-50"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};

export default HeaderBar;