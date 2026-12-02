export interface TeamProject {
  name: string;
  /** Empty when the name already says what it is. */
  desc: string;
  url: string;
}

export interface TeamMember {
  id: string;
  name: string;
  fullName: string;
  role: string;
  location: string;
  /** No fixed home; location is shown as text but not emitted as a Place. */
  nomadic?: boolean;
  bio: string;
  projects: TeamProject[];
  social_links: Array<{
    platform: string;
    url: string;
  }>;
  photo: string;
}

export interface TeamMembersData {
  members: TeamMember[];
}

export const teamMembers: TeamMembersData = {
  members: [
    {
      id: "kirill",
      name: "Kirill",
      fullName: "Kirill Markin",
      role: "Staff Software Engineer, ex-founder",
      location: "London, United Kingdom",
      bio: "12+ years of experience. Builds open-source products and mentors engineers. Works as a fractional CTO and AI technical mentor, and judges at Founder Institute and MassChallenge.",
      projects: [
        {
          name: "Nibomo",
          desc: "Free open-source flashcards app with spaced repetition and offline sync",
          url: "https://nibomo.com/"
        },
        {
          name: "Expense Budget Tracker",
          desc: "Open-source personal finance tracker for budgets in multiple currencies",
          url: "https://nentaf.com/"
        },
        {
          name: "repo-to-text",
          desc: "Turns a repository into a single text file for LLMs",
          url: "https://github.com/kirill-markin/repo-to-text"
        },
        {
          name: "Articles",
          desc: "Writing on coding with AI agents",
          url: "https://kirill-markin.com/articles/"
        }
      ],
      social_links: [
        {
          platform: "site",
          url: "https://kirill-markin.com/"
        },
        {
          platform: "linkedin",
          url: "https://www.linkedin.com/in/kirill-markin/"
        },
        {
          platform: "youtube",
          url: "https://www.youtube.com/@kirill-markin"
        },
        {
          platform: "github",
          url: "https://github.com/kirill-markin"
        },
        {
          platform: "telegram",
          url: "https://t.me/kirmark"
        },
        {
          platform: "insta",
          url: "https://www.instagram.com/kirill.markin.kira/"
        },
        {
          platform: "x",
          url: "https://x.com/kirill_markin_"
        }
      ],
      photo: "/images/team/kirill.jpg"
    },
    {
      id: "kate",
      name: "Katerina",
      fullName: "Katerina Markina",
      role: "Operations manager, producer, coach, neurointegration trainer",
      location: "Digital nomad",
      nomadic: true,
      bio: "10+ years launching projects from scratch: educational programs, festivals, events, digital products, charity projects. Most recently built operations in startups. Now runs a private neurointegration practice, helps people set up AI for their lives, and produces launches for teams.",
      projects: [
        {
          name: "Neurointegration",
          desc: "Private practice and groups",
          url: "https://mind-hearted.com/en/"
        },
        {
          name: "Producing & operations",
          desc: "Launches and fractional operations for teams",
          url: "https://www.markinakv.com/ops/"
        },
        {
          name: "Charity",
          desc: "An international foundation for children, schools in Kenya and Burundi",
          url: "https://www.markinakv.com/charity.html"
        }
      ],
      social_links: [
        {
          platform: "site",
          url: "https://www.markinakv.com/"
        },
        {
          platform: "linkedin",
          url: "https://www.linkedin.com/in/katerina-markina/"
        },
        {
          platform: "insta",
          url: "https://www.instagram.com/markinakv"
        },
        {
          platform: "telegram",
          url: "https://t.me/markinakv"
        },
        {
          platform: "email",
          url: "mailto:km@markinakv.com"
        }
      ],
      photo: "/images/team/kate.jpg"
    },
    {
      id: "andrey",
      name: "Andrey",
      fullName: "Andrey Markin",
      role: "Senior Software Engineer at JetBrains",
      location: "Barcelona, Spain",
      bio: "AI-native product engineer with 6+ years shipping AI products end to end. Builds autonomous agent pipelines with validation loops and cares how the product feels. Took two platforms from zero to launch (15K MAU, 30K+ leads) and now builds ThinkRail, an open-source agent workspace.",
      projects: [
        {
          name: "ThinkRail",
          desc: "Open-source agent workspace at JetBrains, 8K+ stars",
          url: "https://andrey-markin.com/projects/thinkrail"
        },
        {
          name: "PickArt",
          desc: "Art marketplace launched from zero in two months, 15K monthly users",
          url: "https://andrey-markin.com/projects/pickart"
        },
        {
          name: "Outrizz",
          desc: "AI event-marketing platform, 30K+ leads",
          url: "https://andrey-markin.com/projects/outrizz-ai"
        },
        {
          name: "Helping to Leave",
          desc: "Internal tools for a team that evacuates Ukrainians from war zones",
          url: "https://helpingtoleave.org/en"
        }
      ],
      social_links: [
        {
          platform: "site",
          url: "https://andrey-markin.com/"
        },
        {
          platform: "github",
          url: "https://github.com/Mark-Life"
        },
        {
          platform: "linkedin",
          url: "https://www.linkedin.com/in/mark-life"
        },
        {
          platform: "x",
          url: "https://x.com/mark_life_108"
        },
        {
          platform: "telegram",
          url: "https://t.me/mark_life_108"
        }
      ],
      photo: "/images/team/andrey.jpg"
    },
    {
      id: "alex",
      name: "Alex",
      fullName: "Alex Markin",
      role: "Student, artist, specialty coffee barista",
      location: "Amsterdam / Berlin / Copenhagen",
      bio: "Founder of Louppe. Work spans visual arts, documentary photography, writing, video editing, and open creative software.",
      projects: [
        {
          name: "Louppe",
          desc: "Free, open-source, keyboard-first Mac app for culling photos and videos",
          url: "https://louppe.eu/"
        },
        {
          name: "Nibomo",
          desc: "Active contributor to the open-source flashcards app",
          url: "https://nibomo.com/"
        },
        {
          name: "“The authoritarian playbook is always the same”",
          desc: "New York Times summer reading contest winner",
          url: "https://www.nytimes.com/2025/06/24/learning/the-authoritarian-playbook-is-always-the-same-the-week-1-winner-of-our-summer-reading-contest.html"
        },
        {
          name: "Coffee recipe calculator",
          desc: "Choose a recipe, adjust the quantities, and brew it your way",
          url: "https://alex-markin.com/coffee"
        }
      ],
      social_links: [
        {
          platform: "site",
          url: "https://alex-markin.com/"
        },
        {
          platform: "insta",
          url: "https://www.instagram.com/murlexander/"
        },
        {
          platform: "flickr",
          url: "https://www.flickr.com/photos/194911743@N06/"
        },
        {
          platform: "substack",
          url: "https://substack.com/@alexmarkin"
        },
        {
          platform: "github",
          url: "https://github.com/murlexander"
        },
        {
          platform: "linkedin",
          url: "https://www.linkedin.com/in/alex-markin-1b1b1b234/"
        }
      ],
      photo: "/images/team/alex.jpg"
    }
  ]
};

// Helper functions
export const getTeamMemberById = (id: string): TeamMember | undefined => {
  return teamMembers.members.find(member => member.id === id);
};
