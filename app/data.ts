export const ministry = {
  name: "Bride of Christ Standing in the Gap Ministries",
  person: "Cynthia Rotenberger",
  email: "toheavenandback888@gmail.com",
  paypal: "https://paypal.me/cynthiarotenberger",
  links: {
    hub: "https://linktr.ee/CynthiaRotenberger",
    facebook: "https://www.facebook.com/CynthiaRotenberger",
    ministryFacebook: "https://www.facebook.com/Kairos888Maranatha/",
    instagram: "https://www.instagram.com/cynthiadunamis/",
    tiktok: "https://www.tiktok.com/@cynthiarotenberge8",
    x: "https://x.com/Cynthia_E_R",
    rumble: "https://rumble.com/c/c-6653684",
    youtube: "https://www.youtube.com/@CynthiaRotenberger888",
    legacyYoutube: "https://www.youtube.com/@KAIROS777MARANATHA",
    appleMusic:
      "https://music.apple.com/us/artist/cynthia-rotenberger/655293896",
    spotify: "https://open.spotify.com/artist/2m7fRBms4zIxIDPXfP49oM",
    mainInterview: "https://www.youtube.com/watch?v=LiPjSlNHTYg",
    linkedin: "https://www.linkedin.com/in/cynthia-rotenberger-b5567022",
  },
} as const;

export const primaryNav = [
  { href: "/story", label: "Her story" },
  { href: "/music", label: "Music" },
  { href: "/ministry", label: "Ministry" },
  { href: "/watch", label: "Watch" },
  { href: "/connect", label: "Connect" },
] as const;

export const interviewLinks = [
  {
    href: "https://www.youtube.com/watch?v=LiPjSlNHTYg",
    title: "I Died & Found My Husband in Heaven Waiting for Me",
    source: "Janie Duvall",
    note: "The long-form conversation that introduces Cynthia’s testimony, recovery, prayer, music and ministry.",
  },
  {
    href: "https://www.youtube.com/watch?v=XMKX0QjePq8",
    title: "God Gives Woman Urgent Warning For the End Times Church!",
    source: "Deep Believer",
    note: "A further conversation about the spiritual message Cynthia believes she was sent back to share.",
  },
  {
    href: "https://www.youtube.com/watch?v=P_refbPyEKk",
    title: "She Died In a Fatal Car Crash & Returned With A Word From God",
    source: "Heaven Encounters with Randy Kay",
    note: "A long-form 2022 conversation about Cynthia’s collision, encounter and message.",
  },
  {
    href: "https://www.youtube.com/watch?v=vUaJMU1JH5k",
    title: "Mother Dies In Car Crash…",
    source: "Deep Believer",
    note: "A 2021 first-person interview on Cynthia’s experience, prayer and the love of Jesus.",
  },
] as const;

export function emailHref(subject: string) {
  return `mailto:${ministry.email}?subject=${encodeURIComponent(subject)}`;
}
