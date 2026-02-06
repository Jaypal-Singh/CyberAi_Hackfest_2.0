import React from "react";
import logo from "../../assets/hakathon_logo/logo.jpeg";
import { GridBackground } from "../../Components/GridBackground/GridBackground";
import { Timeline as AceternityTimeline } from "../../Components/ui/timeline";
import {
  Calendar,
  Clock,
  Code,
  Utensils,
  Trophy,
  Monitor,
  Moon,
  Flag,
  CheckCircle,
  Zap,
  Coffee,
  Info
} from "lucide-react";
import { motion } from "framer-motion";

const TimelineEventCard = ({ title, time, children, icon: Icon }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative group"
    >
      <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl opacity-20 group-hover:opacity-40 transition duration-500 blur-sm"></div>
      <div className="relative bg-black/50 backdrop-blur-xl border border-white/10 p-6 rounded-xl hover:border-purple-500/50 transition-colors duration-300">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-purple-500/10 rounded-lg border border-purple-500/20 group-hover:border-purple-500/50 transition-colors">
            {Icon && <Icon className="w-6 h-6 text-purple-400" />}
          </div>
          <div className="flex-1">
            <h4 className="text-xl md:text-2xl font-bold text-white mb-2 flex items-center gap-2">
              {title}
            </h4>
            {time && (
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-4 h-4 text-purple-400" />
                <span className="text-sm font-medium text-purple-300 bg-purple-500/10 px-2 py-1 rounded">
                  {time}
                </span>
              </div>
            )}
            <div className="text-neutral-300 text-sm md:text-base leading-relaxed">
              {children}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Timeline = () => {
  const data = [
    {
      title: "Registration Open",
      content: (
        <TimelineEventCard
          title="Registration Begins"
          time="When Ready"
          icon={Flag}
        >
          <p className="mb-2">The portals open! Students from across the nation can start registering their teams.</p>
          <span className="text-xs text-neutral-500 italic">Website & Brochure Launch</span>
        </TimelineEventCard>
      ),
    },
    {
      title: "25th Mar 2026",
      content: (
        <TimelineEventCard
          title="Registration Closes"
          time="11:59 PM IST"
          icon={CheckCircle}
        >
          <ul className="space-y-2 mt-2">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
              Registration Portals Close
            </li>
            <li className="flex items-center gap-2 text-purple-300 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
              Problem Statement Release
            </li>
          </ul>
        </TimelineEventCard>
      ),
    },
    {
      title: "27th Mar - 8:00 AM",
      content: (
        <TimelineEventCard
          title="Check-in & Breakfast"
          time="8:00 AM – 10:00 AM"
          icon={Coffee}
        >
          Registration and Check-in process for all teams. Fuel up with a hearty breakfast before the hackathon begins!
        </TimelineEventCard>
      ),
    },
    {
      title: "27th Mar - 10:00 AM",
      content: (
        <TimelineEventCard
          title="Opening Ceremony"
          time="10:00 AM – 12:00 PM"
          icon={Zap}
        >
          Official kickoff of Ingenium 2026. Keynote speeches and energy boost!
        </TimelineEventCard>
      ),
    },
    {
      title: "27th Mar - 12:00 PM",
      content: (
        <TimelineEventCard
          title="Lunch Break"
          time="12:00 PM – 1:00 PM"
          icon={Utensils}
        >
          Recharge yourself with a delicious lunch.
        </TimelineEventCard>
      ),
    },
    {
      title: "27th Mar - 1:00 PM",
      content: (
        <TimelineEventCard
          title="Code Rush Begins"
          time="1:00 PM – 6:00 PM"
          icon={Code}
        >
          <p className="text-purple-300 font-bold tracking-wide">THE HACKING MARATHON STARTS!</p>
          <p className="mt-1 opacity-80">Get your fingers on the keyboard and start building.</p>
        </TimelineEventCard>
      ),
    },
    {
      title: "27th Mar - 6:00 PM",
      content: (
        <TimelineEventCard
          title="Round 1 Evaluation"
          time="6:00 PM – 7:00 PM"
          icon={Monitor}
        >
          First round of judging. Show your initial prototyping progress to the mentors.
        </TimelineEventCard>
      ),
    },
    {
      title: "27th Mar - 7:00 PM",
      content: (
        <TimelineEventCard
          title="Code Rush Continues"
          time="7:00 PM – 8:30 PM"
          icon={Code}
        >
          Keep hacking! Incorporate feedback from Round 1.
        </TimelineEventCard>
      ),
    },
    {
      title: "27th Mar - 8:30 PM",
      content: (
        <TimelineEventCard
          title="Dinner"
          time="8:30 PM – 9:30 PM"
          icon={Utensils}
        >
          Dinner time. Relax and network with other teams.
        </TimelineEventCard>
      ),
    },
    {
      title: "27th Mar - 9:30 PM",
      content: (
        <TimelineEventCard
          title="Overnight Code Rush"
          time="9:30 PM – 12:00 AM"
          icon={Moon}
        >
          The night is young! Deep focus coding session begins.
        </TimelineEventCard>
      ),
    },
    {
      title: "28th Mar - 12:00 AM",
      content: (
        <TimelineEventCard
          title="Round 2 Evaluation"
          time="12:00 AM – 1:00 AM"
          icon={Monitor}
        >
          Mid-night check-in. Mentors review your progress and offer help.
        </TimelineEventCard>
      ),
    },
    {
      title: "28th Mar - 1:00 AM",
      content: (
        <TimelineEventCard
          title="Late Night Code Rush"
          time="1:00 AM – 7:00 AM"
          icon={Code}
        >
          Caffeine and Code. Power through the night!
        </TimelineEventCard>
      ),
    },
    {
      title: "28th Mar - 7:30 AM",
      content: (
        <TimelineEventCard
          title="Breakfast"
          time="7:30 AM – 8:30 AM"
          icon={Coffee}
        >
          Morning fuel. Rise and shine, hackers!
        </TimelineEventCard>
      ),
    },
    {
      title: "28th Mar - 8:30 AM",
      content: (
        <TimelineEventCard
          title="Morning Code Rush"
          time="8:30 AM – 10:00 AM"
          icon={Code}
        >
          Final stretch of coding. Polish your prototypes.
        </TimelineEventCard>
      ),
    },
    {
      title: "28th Mar - 10:00 AM",
      content: (
        <TimelineEventCard
          title="Final Round Evaluation"
          time="10:00 AM – 11:00 AM"
          icon={Monitor}
        >
          Pre-final checks. Ensure your project is ready for the demo.
        </TimelineEventCard>
      ),
    },
    {
      title: "28th Mar - 11:00 AM",
      content: (
        <TimelineEventCard
          title="Final Focus"
          time="11:00 AM – 12:30 PM"
          icon={CheckCircle}
        >
          Final touches, bug fixes, and presentation prep.
        </TimelineEventCard>
      ),
    },
    {
      title: "28th Mar - 12:30 PM",
      content: (
        <TimelineEventCard
          title="Lunch Break"
          time="12:30 PM – 1:30 PM"
          icon={Utensils}
        >
          One last meal before the grand finale.
        </TimelineEventCard>
      ),
    },
    {
      title: "28th Mar - 2:00 PM",
      content: (
        <TimelineEventCard
          title="Closing Ceremony"
          time="2:00 PM – 4:00 PM"
          icon={Trophy}
        >
          <div className="bg-gradient-to-r from-yellow-500/20 to-amber-500/20 p-3 rounded-lg border border-yellow-500/30">
            <p className="text-yellow-200 font-bold">Winner Announcement</p>
            <p className="text-sm text-yellow-100/70 mt-1">Celebrating innovation and hard work!</p>
          </div>
        </TimelineEventCard>
      ),
    },
  ];

  return (
    <div className="w-full relative bg-black font-sans">
      <GridBackground className="absolute inset-0 z-0 h-full w-full opacity-50" />
      <div className="relative z-10 pt-20 pb-20">
        {/* Header Logo */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 flex flex-col items-center mb-12 space-y-4"
        >
          <div className="flex items-center gap-6 p-4 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/10 shadow-[0_0_30px_rgba(168,85,247,0.15)]">
            <img
              src={logo}
              alt="Ingenium 2026"
              className="h-[150px] md:h-[180px] object-contain rounded-xl"
            />
          </div>
        </motion.header>

        {/* Title Section */}
        <div className="relative z-10 mb-10 text-center px-4">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-4xl md:text-7xl font-bold tracking-[0.2em] text-white uppercase font-[oswald]"
          >
            TIMELINE
          </motion.h2>
          <div className="flex items-center justify-center gap-4 mt-6">
            <div className="h-[2px] w-12 md:w-32 bg-gradient-to-r from-transparent via-purple-500 to-transparent"></div>
            <div className="w-3 h-3 rotate-45 bg-purple-500 shadow-[0_0_15px_#d946ef] animate-pulse"></div>
            <div className="h-[2px] w-12 md:w-32 bg-gradient-to-l from-transparent via-purple-500 to-transparent"></div>
          </div>
          <p className="text-neutral-400 mt-4 max-w-lg mx-auto text-sm md:text-base">
            Follow the journey of Ingenium 2026 from registration to the final showdown.
          </p>
        </div>

        <AceternityTimeline data={data} />
      </div>
    </div>
  );
};

export default Timeline;
