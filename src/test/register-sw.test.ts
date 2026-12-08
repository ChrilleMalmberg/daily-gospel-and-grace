import { describe, expect, it } from "vitest";

import { shouldRegisterServiceWorker } from "@/lib/register-sw";

describe("offline worker registration", () => {
  it("runs on the published site", () => {
    expect(shouldRegisterServiceWorker("daily-gospel-and-grace.lovable.app", "", false, true)).toBe(
      true,
    );
    expect(shouldRegisterServiceWorker("myfaith.example.com", "", false, true)).toBe(true);
  });

  it("never runs in development, previews, iframes or with ?sw=off", () => {
    expect(shouldRegisterServiceWorker("localhost", "", false, false)).toBe(false);
    expect(
      shouldRegisterServiceWorker("id-preview--17b8911c-5b39.lovable.app", "", false, true),
    ).toBe(false);
    expect(shouldRegisterServiceWorker("preview-2--my-faith.lovable.app", "", false, true)).toBe(
      false,
    );
    expect(shouldRegisterServiceWorker("abc.lovableproject.com", "", false, true)).toBe(false);
    expect(shouldRegisterServiceWorker("daily-gospel-and-grace.lovable.app", "", true, true)).toBe(
      false,
    );
    expect(
      shouldRegisterServiceWorker("daily-gospel-and-grace.lovable.app", "?sw=off", false, true),
    ).toBe(false);
  });

  it("uses bundled content instead of a worker in the Android app", () => {
    expect(shouldRegisterServiceWorker("localhost", "", false, true, true)).toBe(false);
  });
});
