import { getIcon } from "../weatherIcons";
import { describe, expect, test } from "vitest";

describe("getIcon", () => {
  test("returns the sunny icon for weather code 0", () => {
    const icon = getIcon(0);
    expect(icon.alt).toBe("icon representing sunny conditions");
  });
});