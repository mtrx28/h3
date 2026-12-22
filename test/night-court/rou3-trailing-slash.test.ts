import { beforeEach } from "vitest";
import { H3 } from "../../src/h3.ts";
import { describeMatrix } from "../_setup.ts";

describeMatrix("rou3 v0.10 trailing slash handling", (t, { it, expect }) => {
  it("accepts routes with double trailing slashes (v0.9 behavior)", async () => {
    t.app.get("/api", () => "success");
    const res = await t.fetch("/api//");
    expect(res.status).toBe(200);
    expect(await res.text()).toBe("success");
  });

  it("accepts catchall with double trailing slash in param (v0.9 behavior)", async () => {
    t.app.get("/api/**", (event) => {
      const id = event.context.params._;
      return `prefix:${id}`;
    });
    const res = await t.fetch("/api//users");
    expect(res.status).toBe(200);
  });
});