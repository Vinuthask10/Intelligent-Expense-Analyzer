import { Search, Bell, User } from "lucide-react";
import { useAppContext } from "@/context/AppContext";

export default function TopHeader() {
  const { selectedDate, setSelectedDate, userName } = useAppContext();
  const handleNotificationClick = () => {
    alert("You have 3 new financial insights!");
  };

  return (
    <header className="h-16 border-b border-white/5 bg-background/80 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between px-6">
      <div className="flex-1 max-w-xl">
        <div className="flex items-center gap-4">
          <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">View Date:</label>
          <input 
            type="date" 
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-white/5 border border-white/10 rounded-xl py-1.5 px-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all [color-scheme:dark]"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button 
          onClick={handleNotificationClick}
          className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-xl transition-all relative"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-background"></span>
        </button>
        
        <div className="flex items-center gap-3 pl-6 border-l border-white/5 group cursor-pointer">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-white group-hover:text-primary transition-colors">{userName}</p>
            <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">Pro Account</p>
          </div>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center border border-white/10 group-hover:border-primary/30 transition-all">
            <User className="w-5 h-5 text-primary" />
          </div>
        </div>
      </div>
    </header>
  );
}
