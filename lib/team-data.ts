// Team roster data, unchanged from the current site's team.tsx (kept as the
// single source of truth per WORKER-COMMON.md — do not retype names).

export type RoleKind = "mechanical" | "programming" | "business"

export type LeadershipMember = {
  name: string
  position: string
  roleKind: RoleKind
  roleKinds?: RoleKind[]
}

export type TeamMember = {
  name: string
  year: string
}

export type Season = {
  id: string
  label: string
  title: string
  leadership: LeadershipMember[]
  members: TeamMember[]
}

export const roleLabels: Record<RoleKind, string> = {
  mechanical: "Mechanical",
  programming: "Programming",
  business: "Business, outreach, and media",
}

export const roleOrder: RoleKind[] = ["mechanical", "programming", "business"]

export function getMemberRoles(member: LeadershipMember) {
  return member.roleKinds ?? [member.roleKind]
}

export function isCaptain(member: LeadershipMember) {
  return member.position.toLowerCase().includes("captain")
}

export const seasons: Season[] = [
  {
    // From the sign-in portal's roster, 2026-11-24, with full names where the
    // team's roster doc gives a longer one (Mohan: "use full names"); one
    // active portal member is left out on Mohan's word. Titles from the team's
    // roster doc, and Mohan's own portal edits for the two Mech + Electrical leads.
    // Grades from Mohan, 2026-11-24 (the portal has none).
    // Programming Leads, the "Senior Programming Lead" title and the order of
    // the leaders from Mohan, 2026-12-17.
    id: "2026-2027",
    label: "26'-27' Season",
    title: "2026-2027 Team",
    leadership: [
      {
        name: "Mohan Chillara",
        position: "Overall Captain",
        roleKind: "business",
        roleKinds: ["mechanical", "programming", "business"],
      },
      {
        name: "Aahan Kumbham",
        position: "Overall Captain",
        roleKind: "mechanical",
        roleKinds: ["mechanical", "programming", "business"],
      },
      { name: "Shaurya Singh", position: "Senior Business Lead", roleKind: "business" },
      { name: "Shreyansh Panigrahi", position: "Senior Programming Lead", roleKind: "programming" },
      { name: "Daniel Brown", position: "Mech + Electrical Lead", roleKind: "mechanical" },
      { name: "Alexander Wick", position: "Mech + Electrical Lead", roleKind: "mechanical" },
      { name: "Sahejdeep Singh", position: "Programming Lead", roleKind: "programming" },
      { name: "Avin Agrawal", position: "Business Lead", roleKind: "business" },
      { name: "Ishaan Thakur", position: "Business Lead", roleKind: "business" },
    ],
    members: [
      { name: "Shriya Jegannathan", year: "Senior" },
      { name: "Aryan Khurana", year: "Senior" },
      { name: "Shreyasvi Nambi", year: "Senior" },
      { name: "Ishan Pachnanda", year: "Senior" },
      { name: "Rohan Pawar", year: "Senior" },
      { name: "Shreya Samba", year: "Senior" },
      { name: "Pratham Srivastava", year: "Senior" },
      { name: "Tanvi Sunkara", year: "Senior" },
      { name: "Debyash Mohanty", year: "Junior" },
      { name: "Hasini Yalavarthi", year: "Junior" },
      { name: "Amit Chunduri", year: "Sophomore" },
      { name: "Arvin Divvala", year: "Sophomore" },
      { name: "Arnav Magdum", year: "Sophomore" },
      { name: "Rikhil Alluri", year: "Freshman" },
      { name: "Nived Menon", year: "Freshman" },
      { name: "Prithika Ravi", year: "Freshman" },
      { name: "Aarya Vilvaray", year: "Freshman" },
    ],
  },
  {
    id: "2025-2026",
    label: "25'-26' Season",
    title: "2025-2026 Team",
    leadership: [
      { name: "Aadhitya Senthilkumar", position: "Mech Captain", roleKind: "mechanical" },
      { name: "Raghav Ramprasad", position: "Business Captain", roleKind: "business" },
      { name: "Shiven Velagapudi", position: "Programming Lead", roleKind: "programming" },
      { name: "Kavin Ravi", position: "Mech Captain", roleKind: "mechanical" },
      { name: "Nirbhay Challa", position: "Scouting Lead", roleKind: "business" },
      { name: "Sanjana Rajaram", position: "CAD Lead", roleKind: "mechanical" },
      { name: "Sachin Rajan", position: "Driver", roleKind: "mechanical" },
      { name: "Shaurya Singh", position: "Outreach Lead", roleKind: "business" },
      { name: "Shreyansh Panigrahi", position: "Programming Lead", roleKind: "programming" },
      {
        name: "Mohan Chillara",
        position: "Business and Mech Lead",
        roleKind: "business",
        roleKinds: ["business", "mechanical"],
      },
    ],
    members: [
      { name: "Arnau Ariga", year: "Senior" },
      { name: "Linda Zhang", year: "Senior" },
      { name: "Amrith Ponneth", year: "Senior" },
      { name: "Chaitanya Polavarapu", year: "Senior" },
      { name: "Chetan Kapavarapu", year: "Senior" },
      { name: "Dhruva Venkatraman", year: "Senior" },
      { name: "Eshwar Mahadevan", year: "Senior" },
      { name: "Gabriel Bell", year: "Senior" },
      { name: "Kavin Dasari", year: "Senior" },
      { name: "Rishi Alluri", year: "Senior" },
      { name: "Alexander Wick", year: "Junior" },
      { name: "Daniel Brown", year: "Junior" },
      { name: "Dheemanth Suddekunte", year: "Junior" },
      { name: "Ishaant Majumdar", year: "Junior" },
      { name: "Ishan Pachnada", year: "Junior" },
      { name: "Shreya Samba", year: "Junior" },
      { name: "Aahan Kumbham", year: "Sophomore" },
      { name: "Aryaman Jalota", year: "Sophomore" },
      { name: "Sathyndhira J Thirumal", year: "Freshman" },
      { name: "Shanavi Rajaram", year: "Freshman" },
      { name: "Shivani Umashanker", year: "Freshman" },
    ],
  },
  {
    id: "2024-2025",
    label: "24'-25' Season",
    title: "2024-2025 Team",
    leadership: [
      // Tanush added as Overall Captain (Mohan, 2026-11-26); moved up from the members list.
      {
        name: "Tanush Saxena",
        position: "Overall Captain",
        roleKind: "mechanical",
        roleKinds: ["mechanical", "programming", "business"],
      },
      // Kaushal also an Overall Captain (Mohan, 2026-12-18); moved up from the Captains.
      {
        name: "Kaushal Prasath",
        position: "Overall Captain",
        roleKind: "mechanical",
        roleKinds: ["mechanical", "programming", "business"],
      },
      { name: "Aadhitya Senthilkumar", position: "Captain", roleKind: "mechanical" },
      { name: "Meghana Chodavarapu", position: "Captain", roleKind: "business" },
      { name: "Diya Sangal", position: "Captain", roleKind: "business" },
      { name: "Raghav Ramprasad", position: "Business Lead", roleKind: "business" },
      { name: "Sachin Rajan", position: "Business Lead", roleKind: "business" },
      { name: "Kavin Ravi", position: "Programming Lead", roleKind: "programming" },
      { name: "Nirbhay Challa", position: "Scouting Lead", roleKind: "business" },
      { name: "Sofy Gutierrez", position: "Mech Lead", roleKind: "mechanical" },
      { name: "Jose Hernandez", position: "CAD Lead", roleKind: "mechanical" },
      { name: "Rayhan Mohammad", position: "Programming Lead", roleKind: "programming" },
      { name: "Ethan Zheng", position: "Electrical Lead", roleKind: "mechanical" },
    ],
    members: [
      { name: "Mayank Jain", year: "Senior" },
      { name: "Shreyas Kadari", year: "Senior" },
      { name: "Rishi Alluri", year: "Junior" },
      { name: "Kavin Dasari", year: "Junior" },
      { name: "Ahaan Girotra", year: "Junior" },
      { name: "Chetan Kapavarapu", year: "Junior" },
      { name: "Medha Kota", year: "Junior" },
      { name: "Roy Lee", year: "Junior" },
      { name: "Eshwar Mahadevan", year: "Junior" },
      { name: "Chaitanya Polavarapu", year: "Junior" },
      { name: "Amrith Ponneth", year: "Junior" },
      { name: "Sanjana Rajaram", year: "Junior" },
      { name: "Vishruth Thota", year: "Junior" },
      { name: "Vishva Venkatesh", year: "Junior" },
      { name: "Dhruva Venkatraman", year: "Junior" },
      { name: "Mykhailo Bolshakov", year: "Sophomore" },
      { name: "Shubhangi Dixit", year: "Sophomore" },
      { name: "Ishaant Majumdar", year: "Sophomore" },
      { name: "Shreyansh Panigrahi", year: "Sophomore" },
      { name: "Shreya Samba", year: "Sophomore" },
      { name: "Ansh Shah", year: "Sophomore" },
      { name: "Gyan Padoli", year: "Sophomore" },
      { name: "Rishi Vijaykrishna", year: "Sophomore" },
      { name: "Anjaneya Narayan", year: "Sophomore" },
      { name: "Mohan Chillara", year: "Freshman" },
    ],
  },
]
