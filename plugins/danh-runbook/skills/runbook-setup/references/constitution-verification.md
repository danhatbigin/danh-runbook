# Template: verification principle

Add to the verification principle of `docs/sdlc/constitution.md`, as an amendment with a version bump, the date and the approving role. Keep the repo's own wording for the parts it already has.

```markdown
Checks run through the commands in `.sdlc/config.json`. While a change is being built, a round MAY run
<the shortened mode this repo has, for example "the tests a change can reach" or "static checks first">;
such a round reports itself as shortened and never as a full pass. The last run before a pull request is
opened or updated for review, and every CI run, MUST be the full `test` command with no filter, and only
that result supports a claim that the suite passes. Quote each final status verbatim. A skipped,
unconfigured or environment-blocked check keeps that status in the report.

UI changes MUST carry visual evidence: images of each changed screen or specimen in every theme and at
every target width or device the design system names. A UI review without them is recorded as incomplete.
```

Amendment line:

```markdown
<version> (<date>): the <approving role> allowed shortened rounds during a build and required visual
evidence for UI changes. Rationale: one full run takes <measured time>; <what a shortened round skips>.
```

Only add the first paragraph when the repo actually has a shortened mode. If it has none and the full run is within the target, leave the principle as it is and add the second paragraph alone.
