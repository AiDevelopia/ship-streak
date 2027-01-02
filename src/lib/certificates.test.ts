import { describe, expect, it } from "vitest";
import {
  BUILD_CLOSED,
  certificateText,
  getCertificatesForBuilder,
  parcelLayout,
  stampLayout,
  
} from "./certificates";

describe("certificates", () => {
  it("are switched off by default", () => {
    expect(BUILD_CLOSED).toBe(false);
  });

  it("exist only for builders with accepted tasks", () => {
    expect(getCertificatesForBuilder("ada")).toHaveLength(1);
    expect(getCertificatesForBuilder("sam")).toHaveLength(0);
  });

  it("are filled from the data", () => {
    const words = certificateText(getCertificatesForBuilder("ada")[0]);
    expect(words.shipped).toBe("Build the Latest Logs section. Improve the profile layout.");
    expect(words.taskCount).toBe("2 accepted tasks, one parcel each");
    expect(words.date).toBe("22 December 2026");
    expect(words.stampDay).toBe("22 Dec");
  });

  it("draw one parcel and one stamp per task, up to 6", () => {
    for (let count = 1; count <= 8; count++) {
      expect(parcelLayout(count).positions).toHaveLength(Math.min(count, 6));
      expect(stampLayout(count).xs).toHaveLength(Math.min(count, 6));
    }
  });
});