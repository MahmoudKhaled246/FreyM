import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { createTransport } from "nodemailer";

test("contact mail keeps one recipient and embeds the logo without external access", async () => {
  const transport = createTransport({
    streamTransport: true,
    buffer: true,
    disableFileAccess: true,
    disableUrlAccess: true,
  });
  const address = "visitor+contact@example.com";
  const logo = await readFile(new URL("../public/images/brand/frey-m-logo-adaptive.png", import.meta.url));
  const result = await transport.sendMail({
    from: { name: "Frey-M Website", address: "info@example.com" },
    to: { name: "", address },
    subject: "Confirmation",
    html: '<img src="cid:brand@example.com">',
    attachments: [{ filename: "logo.png", content: logo, cid: "brand@example.com" }],
  });
  assert.deepEqual(result.envelope.to, [address]);
  assert.match(result.message.toString(), /Content-ID: <brand@example.com>/i);
});
