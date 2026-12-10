import scheduleDecember from "../assets/schedule/december-2026.png";

export const currentSchedule = {
  month: "December 2026",
  poster: scheduleDecember,
  note: "The schedule is subject to change. Any updates or additional events will be announced later.",

  events: [
    {
      id: 1,
      date: "4 December",
      title: "Spotify Wrapped 2026",
      artist: "",
      type: "Event",
      time: "09:00 CET",
      details: [
        "One Bangkok Forum",
        "Registration at Chang Canvas",
      ],
    },
    {
      id: 2,
      date: "17 December",
      title: "Love on Hire – Final Episode",
      artist: "GinJay",
      type: "Final Episode",
      time: "09:00 CET",
      details: [
        "Centerpoint Entertainment",
      ],
    },
    {
      id: 3,
      date: "19 December",
      title: "Dinner with Ginny Event",
      artist: "Ginny",
      type: "Private Event",
      time: "13:00 CET",
      details: [],
    },
    {
      id: 4,
      date: "26 December",
      title: "AMWEL+KENKO Exclusive Event with Jayna",
      artist: "Jayna",
      type: "Exclusive Event",
      time: "09:00 CET",
      details: [],
    },
  ],
};