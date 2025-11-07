"use client"
import { useTheme } from "next-themes"
import { Laptop, MoonIcon, SunIcon } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion as m, Variants } from "motion/react";

export const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const icons = [
    {
      text: "System",
      icon: <Laptop size={18} />
    },
    {
      text: "Dark",
      icon: <MoonIcon size={18} />
    },
    {
      text: "Light",
      icon: <SunIcon size={18} />
    }
  ]

  const dropDownVariants: Variants = {
    hidden: {
      opacity: 0,
      y: -10,
      transition: {
        duration: 0.1,
       
      }
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.2,

      }
    }
  }

  return (
    <div className="relative flex items-center gap-2">
      <button
        onClick={() => setIsOpen(!isOpen)}

        className={`p-2 rounded-full bg-transparent relative cursor-pointer hover:bg-(--hover-bg-color) transition-colors duration-300 ${theme === "system" ? "bg-gray-200" : ""}`}
      >
        {theme === "system" ? <Laptop size={18} /> : theme === "dark" ? <MoonIcon size={18} /> : <SunIcon size={18} />}
  
      </button>
      <AnimatePresence>
        {
        isOpen &&
          <m.div variants={dropDownVariants} initial="hidden" animate="visible" exit="hidden"
          className="flex flex-col border border-(--border-color)  rounded-lg overflow-hidden 
         absolute top-full right-0 mt-2 bg-background shadow-lg -z-10">
          {
            icons.map((item, index) => 
              <button
                onClick={() => {
                  setTheme(item.text.toLowerCase());
                  setIsOpen(false);
                }}
                key={index} className="cursor-pointer flex gap-2 items-center text-sm
                 hover:bg-(--hover-bg-color) rounded px-2 py-1">
                {item.icon}
                {item.text}
              </button>)              
          }
        </m.div>
        }
      </AnimatePresence>

    </div>
  );
}

