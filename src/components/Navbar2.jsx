import { IoMdHome } from "react-icons/io";
import { IoBed } from "react-icons/io5";
import { MdDining } from "react-icons/md";
import { CiCalendar } from "react-icons/ci";
import { FaPhoneAlt } from "react-icons/fa";

const Navbar2 = () => {
  const navItems = [
    { icon: IoMdHome, label: "Home" },
    { icon: IoBed, label: "Rooms" },
    { icon: MdDining, label: "Dining" },
    { icon: CiCalendar, label: "Booking" },
    { icon: FaPhoneAlt, label: "Contact" },
  ];

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-end gap-6 px-6 py-3 rounded-full bg-white/10 backdrop-blur-xl text-white shadow-2xl border border-white/20">

        {navItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="group relative flex flex-col items-center justify-end cursor-pointer"
            >
              {/* Tooltip */}
              <span className="absolute -top-10 scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300 bg-black/70 px-3 py-1 rounded-md text-xs backdrop-blur-md">
                {item.label}
              </span>

              {/* Icon */}
              <div className="transition-all duration-300 group-hover:-translate-y-2 group-hover:scale-125 group-hover:text-white/100 text-white/80">
                <Icon size={24} />
              </div>
            </div>
          );
        })}

      </div>
    </div>
  );
};

export default Navbar2;