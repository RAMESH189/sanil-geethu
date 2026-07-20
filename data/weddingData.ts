export const weddingData = {
  music: {
    src: "/song.mp4",
    volume: 0.6,
  },

  couple: {
    bride: "Geethu",
    groom: "Sanil",
    tagline: "Together Forever",
  },

  weddingDate: "2026-08-17",
  weddingDateInWords: "Aug 17th, 2026",
  weddingTime: "11:30 AM",

  invitationMessage: {
    title: "You're Invited",
    description:
      "Mrs. Ancy Davis & Mr. Davis K. P. (Late) cordially invite you and your family to celebrate the joyous wedding of their beloved son Sanil with Geethu. Your presence and blessings will make our special day even more memorable.",
  },

  events: [
    {
      id: 1,
      name: "Wedding Ceremony",
      date: "2026-08-17",
      time: "11:30 AM",
      venue: "Christ the King Monastery Parish",
      address: "Karukutty, Kerala",
      description: "Join us as we begin our new journey together with the blessings of our loved ones.",
      location: "https://maps.app.goo.gl/X258Tj8u1yRB9qfp7",
    },
    {
      id: 2,
      name: "Reception",
      date: "2026-08-17",
      time: "12:30 PM",
      venue: "Parish Hall, Christ the King Monastery Parish",
      address: "Karukutty, Kerala",
      description: "Celebrate with us over lunch and joyful moments.",
      location: "https://maps.app.goo.gl/dVtCyN4D77uXMQYs5",
    },
  ],

  venues: [
    {
      id: 1,
      name: "Christ the King Monastery Parish",
      address: "Karukutty, Kerala",
      description: "Wedding Ceremony Venue",
      image: "/venue-1.jpg",
      date: "2026-08-17",
      time: "11:30 AM",
      location: "https://maps.app.goo.gl/X258Tj8u1yRB9qfp7",
      venueType: "Wedding Ceremony",
    },
    {
      id: 2,
      name: "Parish Hall",
      address: "Christ the King Monastery Parish, Karukutty",
      description: "Reception Venue",
      image: "/venue-1.jpg",
      date: "2026-08-17",
      time: "12:30 PM",
      location: "https://maps.app.goo.gl/dVtCyN4D77uXMQYs5",
      venueType: "Reception",
    },
  ],

  schedule: [
    {
      time: "11:00 AM",
      event: "Guests Arrival",
    },
    {
      time: "11:30 AM",
      event: "Wedding Ceremony",
    },
    {
      time: "12:30 PM",
      event: "Reception & Lunch",
    },
  ],

  gallery: [
    { id: 1, src: "/image1.jpeg", alt: "Bride & Groom", type: "image" },
    { id: 2, src: "/image2.jpeg", alt: "Bride & Groom", type: "image" },
    { id: 3, src: "/image4.jpeg", alt: "Bride & Groom", type: "image" },
    { id: 4, src: "/image3.jpeg", alt: "Bride & Groom", type: "image" },
    { id: 5, src: "/image5.jpeg", alt: "Bride & Groom", type: "image" },
    { id: 6, src: "/image6.jpeg", alt: "Bride & Groom", type: "image" },
    { id: 7, src: "/image8.jpeg", alt: "Bride & Groom", type: "image" },
    { id: 8, src: "/image7.jpeg", alt: "Bride & Groom", type: "image" },
    { id: 9, src: "/image9.jpeg", alt: "Bride & Groom", type: "image" },
    { id: 10, src: "/image12.jpeg", alt: "Bride & Groom", type: "image" },
    { id: 11, src: "/image11.jpeg", alt: "Bride & Groom", type: "image" },
    { id: 12, src: "/image10.jpeg", alt: "Bride & Groom", type: "image" },
    { id: 13, src: "/image13.jpeg", alt: "Bride & Groom", type: "image" },
    { id: 14, src: "/image14.jpeg", alt: "Bride & Groom", type: "image" },
  ],

  couple_story: [
    {
      type: "The Beginning",
      title: "A Match Made by Grace",
      description:
        "Every beautiful story begins with God's perfect timing. Our families came together, hearts connected, and what began as a meeting soon became a promise of forever.",
    },
    {
      type: "Growing Together",
      title: "From Conversations to Commitment",
      description:
        "With every conversation, every prayer, and every smile, our bond grew stronger. We found friendship, trust, and love in each other.",
    },
    {
      type: "The Big Day",
      title: "Forever Starts Here",
      description:
        "On August 17, 2026, surrounded by our families and friends, we begin the most beautiful chapter of our lives together.",
    },
  ],

  contacts: {
    groom: "",
    bride: "",
    email: "",
  },

  family: {
    groomParents:
      "Mrs. Ancy Davis & Mr. Davis K. P. (Late)",
    groomAddress:
      "Kochappilly House, Karukutty P.O., Karukutty - 683576",

    brideParents:
      "Mrs. Lovely & Mr. Kuriakose K. C.",
    brideAddress:
      "Keerambal House, Annayode, Koombara Bazar P.O., Kozhikode - 673604",

    hostedBy:
      "Sunsieve, Soniya, Sonet",
    contactNumber: "9605889101",
  },

  bibleVerse: {
    reference: "Genesis 2:18",
    text:
      "And the Lord God said, 'It is not good for man to be alone; I will make him a helper suitable for him.'",
  },

  color: {
    background: "#FBFAFE", backgroundRgb: "251, 250, 254",
    whiteBackGround: "#FFFFFF", whiteBackGroundRgb: "255, 255, 255",
    text: "#4A3B5C", textRgb: "74, 59, 92",
    primary: "#6F4E91", primaryRgb: "111, 78, 145",   // was C8B8E8 — too pale to read as text
    secondary: "#9B85B8", secondaryRgb: "155, 133, 184",
    tertiary: "#EEE7F8", tertiaryRgb: "238, 231, 248",
    overlay: "#E2D6F2", overlayRgb: "226, 214, 242",
    heading: "#43315A", headingRgb: "67, 49, 90",
    glow: "#7B57B0", glowRgb: "123, 87, 176",          // was A88FD0 — same problem
  }
};