import { describe, expect, it } from "vitest";
import { education, profile } from "./profile";

describe("education graduation years", () => {
  it("records the requested SMK year as 2026", () => {
    const school = education.find((entry) => entry.school === "SMK Bina Mandiri Kota Bekasi");
    expect(Number(school?.period.match(/\d{4}/)?.[0])).toBe(2026);
  });
  it("records kindergarten graduation in 2016", () => {
    const kindergarten = education.find((entry) => entry.major === "Taman Kanak-kanak");
    expect(Number(kindergarten?.period.match(/\d{4}/)?.[0])).toBe(2016);
  });

  it("records primary school graduation in 2022", () => {
    const primarySchool = education.find((entry) => entry.major === "Sekolah Dasar");
    expect(Number(primarySchool?.period.match(/\d{4}/)?.[0])).toBe(2022);
  });
});

describe("contact map destination", () => {
  it("points the contact map to Jl. Melur 2 without changing the SMK map", () => {
    const destination = new URL(profile.mapsUrl).searchParams.get("query");
    expect(destination).toBe("Jl. Melur 2, Jakasampurna, Kec. Bekasi Bar., Kota Bks, Jawa Barat 17145");
    const school = education.find((entry) => entry.school === "SMK Bina Mandiri Kota Bekasi");
    expect(school?.mapsUrl).not.toBe(profile.mapsUrl);
  });
});