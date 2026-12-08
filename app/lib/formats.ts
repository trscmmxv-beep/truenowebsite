// The four ways a skater or a school can work with Trueno. Same across all
// disciplines, so it lives here rather than repeated per sport in programmes.json.
export const FORMATS = [
  {
    slug: "academy",
    name: "Open academy",
    who: "Parents and skaters",
    body: "Regular evening batches at a Trueno centre. Open to any skater, whether or not they study at the host institution. Enrol by level, train through the week, enter events through the year.",
    detail: "Mon–Fri evenings · Enrol direct",
    image: "ph-academy",
  },
  {
    slug: "school",
    name: "School programme",
    who: "Principals and PE heads",
    body: "Trueno coaches on your campus, inside the timetable or after it. We bring the coach, the curriculum, the gear rule and the event entries. You bring a surface and a slot.",
    detail: "In-timetable or after-school · Written proposal",
    image: "ph-school",
  },
  {
    slug: "clinic",
    name: "Clinic",
    who: "Developing skaters",
    body: "One discipline, one specific skill. Starts and cornering for racers, spins and edges for artistic skaters, ramps for skateboarders, cone lines for slalom.",
    detail: "7–10 days · Small groups",
    image: "ph-clinic",
  },
  {
    slug: "camp",
    name: "Seasonal camp",
    who: "Everyone, 4 and up",
    body: "Summer and winter intensives in the school holidays. Longer sessions, more reps, a fun competition on the last day. The fastest way to move up a level.",
    detail: "1–2 weeks · Summer and winter",
    image: "ph-camp",
  },
] as const;

export type Format = (typeof FORMATS)[number];
