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

/**
 * Certificates only appear once the build is finished and closed.
 * Leave this false in commits. Set it to true locally to test.
 */
export const BUILD_CLOSED: boolean = false;

/** The words and links printed on both looks. */
export function certificateText({ tasks }: BuilderCertificate) {
  // The designs have room for one date and one proof link: the newest task's.
  const ordered = [...tasks].sort((a, b) => a.acceptedAt.localeCompare(b.acceptedAt));
  const latest = ordered[ordered.length - 1];
  const format = (month: "short" | "long") =>
    new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month,
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(`${latest.acceptedAt}T00:00:00Z`));

  return {
    shipped: ordered.map((task) => `${task.title.replace(/\.$/, "")}.`).join(" "),
    date: format("long"),
    stampDay: format("short").replace(/ \d{4}$/, ""),
    stampYear: latest.acceptedAt.slice(0, 4),
    proofUrl: latest.proofUrl,
    proofLabel: latest.proofUrl.replace(/^https?:\/\//, ""),
    taskCount:
      tasks.length === 1 ? "1 accepted task" : `${tasks.length} accepted tasks, one parcel each`,
  };
}

/** Top-left corner of each airmail stamp, and the scale they share. */
export function stampLayout(taskCount: number) {
  const count = Math.min(taskCount, 6);
  const scale = count > 4 ? 0.82 : 1;
  const step = count > 4 ? 82 : 100;
  const last = count > 4 ? 990 : 972;
  const xs = Array.from({ length: count }, (_, i) => last - (count - 1 - i) * step);
  return { scale, xs };
}

/** Position of each market-stall parcel, and the scale they share. */
export function parcelLayout(taskCount: number) {
  const count = Math.min(Math.max(taskCount, 1), 6);
  const layouts: [number, number][][] = [
    [[830, 500]],
    [[773, 500], [887, 500]],
    [[773, 500], [887, 500], [830, 416]],
    [[716, 500], [830, 500], [944, 500], [773, 416]],
    [[716, 500], [830, 500], [944, 500], [773, 416], [887, 416]],
    [[716, 500], [830, 500], [944, 500], [773, 416], [887, 416], [830, 332]],
  ];
  const scale = count === 1 ? 2.1 : count <= 3 ? 1.5 : 1;
  return { scale, positions: layouts[count - 1] };
}