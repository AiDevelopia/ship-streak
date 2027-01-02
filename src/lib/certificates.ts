export interface AcceptedTask {
  id: string;
  title: string;
  acceptedAt: string;
  proofUrl: string;
}

export interface BuilderCertificate {
  handle: string;
  certificateNumber: string;
  tasks: AcceptedTask[];
}

// Temporary sample data for development.
// Replace with real accepted-task data when that source is available.
const SAMPLE_ACCEPTED_TASKS: BuilderCertificate[] = [
  {
    handle: "ada",
    certificateNumber: "BS1-ADA-001",
    tasks: [
      {
        id: "ada-task-1",
        title: "Build the Latest Logs section",
        acceptedAt: "2026-12-20",
        proofUrl: "https://github.com/AiDevelopia/ship-streak",
      },
      {
        id: "ada-task-2",
        title: "Improve the profile layout",
        acceptedAt: "2026-12-22",
        proofUrl: "https://github.com/AiDevelopia/ship-streak",
      },
    ],
  },
  {
    handle: "kofi",
    certificateNumber: "BS1-KOFI-001",
    tasks: [
      {
        id: "kofi-task-1",
        title: "Design the streak rules",
        acceptedAt: "2026-12-21",
        proofUrl: "https://github.com/AiDevelopia/ship-streak",
      },
    ],
  },
];

export function getCertificatesForBuilder(handle: string) {
  return SAMPLE_ACCEPTED_TASKS
    .filter((certificate) => certificate.handle === handle)
    .map((certificate) => ({
      ...certificate,
      tasks: certificate.tasks.slice(0, 6),
    }))
    .filter((certificate) => certificate.tasks.length > 0);
}