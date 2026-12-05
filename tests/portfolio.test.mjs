import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("tablet navigation and contact labels stay accessible", async () => {
  const [navbar, contact] = await Promise.all([
    read("components/Navbar.tsx"),
    read("components/Contact.tsx"),
  ]);

  assert.match(navbar, /className="flex lg:hidden"/);
  assert.match(navbar, /aria-expanded=\{isOpen\}/);

  for (const field of ["name", "email", "subject", "message"]) {
    assert.match(contact, new RegExp(`htmlFor="contact-${field}"`));
    assert.match(contact, new RegExp(`id="contact-${field}"`));
  }
});

test("GitHub Pages export uses the repository base path", async () => {
  const [config, particles, workflow] = await Promise.all([
    read("next.config.mjs"),
    read("components/ParticleHead.tsx"),
    read(".github/workflows/deploy.yml"),
  ]);

  assert.match(config, /output: "export"/);
  assert.match(config, /GITHUB_ACTIONS \? "\/manujanaranketh" : ""/);
  assert.match(particles, /NEXT_PUBLIC_BASE_PATH/);
  assert.match(workflow, /path: \.\/out/);
});

test("portfolio content is editable through Pages CMS", async () => {
  const [content, cms] = await Promise.all([
    read("data/portfolioData.json"),
    read(".pages.yml"),
  ]);

  const portfolio = JSON.parse(content);

  assert.equal(portfolio.otherProjects[1].githubUrl, "https://github.com/ManujanaR/manujanaranketh");
  assert.match(cms, /path: data\/portfolioData\.json/);
  assert.match(cms, /name: otherProjects/);
  assert.match(cms, /name: skillCategories/);
  assert.match(cms, /name: journey/);
});
