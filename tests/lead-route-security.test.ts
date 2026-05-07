import { describe, expect, it } from "vitest";
import { POST } from "@/app/api/lead/route";

describe("lead API request hardening", () => {
  it("rejects unexpected content types before parsing the form body", async () => {
    const response = await POST(
      new Request("http://localhost/api/lead", {
        method: "POST",
        headers: {
          "content-type": "application/json"
        },
        body: "{}"
      })
    );

    expect(response.status).toBe(415);
  });

  it("rejects oversized requests before parsing multipart form data", async () => {
    const response = await POST(
      new Request("http://localhost/api/lead", {
        method: "POST",
        headers: {
          "content-type": "multipart/form-data; boundary=lead",
          "content-length": String(6 * 1024 * 1024 + 1)
        },
        body: ""
      })
    );

    expect(response.status).toBe(413);
  });
});
