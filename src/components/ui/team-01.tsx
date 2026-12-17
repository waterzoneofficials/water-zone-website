"use client";

import React from "react";

const LinkedinIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M13.633 13.633h-2.37V9.92c0-.885-.017-2.025-1.234-2.025-1.235 0-1.424.965-1.424 1.96v3.778h-2.37V5.998H8.51v1.043h.031a2.5 2.5 0 0 1 2.246-1.233c2.403 0 2.846 1.58 2.846 3.637zM3.56 4.954a1.376 1.376 0 1 1 0-2.751 1.376 1.376 0 0 1 0 2.751m1.185 8.679H2.372V5.998h2.373zM14.815.001H1.18A1.17 1.17 0 0 0 0 1.154v13.691A1.17 1.17 0 0 0 1.18 16h13.635A1.17 1.17 0 0 0 16 14.845V1.153A1.17 1.17 0 0 0 14.815 0"
      fill="currentColor"
    />
  </svg>
);

const GlobeIcon = ({ size = 16 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" />
    <line x1="2" x2="22" y1="12" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  socials: {
    website: string;
    linkedin: string;
  };
}

const DEFAULT_TEAM_DATA: TeamMember[] = [
  {
    name: "Arun Kumar",
    role: "Founder & Chief Water Engineer",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=640&auto=format&fit=crop",
    socials: {
      website: "/about-us",
      linkedin: "https://www.linkedin.com",
    },
  },
  {
    name: "Divya Krishnan",
    role: "Water Quality & TDS Specialist",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=640&auto=format&fit=crop",
    socials: {
      website: "/contact-us#schedule",
      linkedin: "https://www.linkedin.com",
    },
  },
  {
    name: "Karthik Subramanian",
    role: "Commercial & Industrial RO Lead",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=640&auto=format&fit=crop",
    socials: {
      website: "/our-products",
      linkedin: "https://www.linkedin.com",
    },
  },
  {
    name: "Ananya Ramesh",
    role: "24-Hour Doorstep Service Head",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=640&auto=format&fit=crop",
    socials: {
      website: "/contact-us",
      linkedin: "https://www.linkedin.com",
    },
  },
];

const TEAM_STYLES = `
@keyframes wz-team01-head {
  from {
    opacity: 0;
    transform: translateY(-40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes wz-team01-card {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.wz-team01-head {
  animation: wz-team01-head 0.8s cubic-bezier(0.21, 0.47, 0.32, 0.98) both;
}

.wz-team01-card {
  animation: wz-team01-card 0.8s cubic-bezier(0.21, 0.47, 0.32, 0.98) both;
}

@media (prefers-reduced-motion: reduce) {
  .wz-team01-head,
  .wz-team01-card {
    animation: none;
  }
}
`;

export default function Team01({
  members = DEFAULT_TEAM_DATA,
}: {
  members?: TeamMember[];
}) {
  return (
    <section className="w-full bg-white">
      <style>{TEAM_STYLES}</style>
      <div className="py-8 sm:py-16 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-8 px-4 sm:px-6 md:gap-16 lg:px-16">
          <div className="wz-team01-head mx-auto flex max-w-xl flex-col items-center justify-center gap-4 text-center">
            <span className="inline-flex items-center rounded-full border border-border px-3 py-1 text-sm font-medium text-foreground">
              Team
            </span>
            <h2 className="text-3xl font-medium text-foreground md:text-5xl">
              Meet the engineering minds behind our success
            </h2>
          </div>

          <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {members.map((value, index) => (
              <div
                key={value.name}
                style={{ animationDelay: `${index * 0.1}s` }}
                className="wz-team01-card group flex flex-col items-center justify-center gap-6"
              >
                <img
                  className="aspect-[4/4.3] w-full object-cover transition-all duration-300 group-hover:grayscale"
                  src={value.image}
                  alt={value.name}
                />
                <div className="flex w-full flex-col items-center justify-center gap-4">
                  <div className="flex flex-col items-center justify-center gap-2 text-center">
                    <h3 className="text-2xl font-medium text-foreground">
                      {value.name}
                    </h3>
                    <p className="text-sm font-normal text-muted-foreground">
                      {value.role}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={value.socials.website}
                      aria-label={`${value.name} website`}
                      className="rounded-full p-2 text-foreground transition-colors hover:bg-slate-100"
                    >
                      <GlobeIcon size={16} />
                    </a>
                    <a
                      href={value.socials.linkedin}
                      aria-label={`${value.name} LinkedIn`}
                      className="rounded-full p-2 text-foreground transition-colors hover:bg-slate-100"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <LinkedinIcon size={16} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
