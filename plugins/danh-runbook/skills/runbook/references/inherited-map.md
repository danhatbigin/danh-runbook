# Inherited from danh-method

danh-runbook 0.2.0 took over what was worth keeping from danh-method 0.5.0 and danh-method was retired. The files copied from it keep their original wording (Vietnamese) and their original terms. Read them with the mapping below. Where an inherited file and sdlc disagree, sdlc wins; where an inherited file and a repo's own files disagree, the repo wins.

## Where each inherited part lives

| From danh-method | Now | Used at |
|---|---|---|
| `design-tokens` (skill, scripts, playground assets, references) | skill `design-tokens` | design change, before the first prototype |
| `design-prototype` (skill, scripts, references) | skill `design-prototype` | design change |
| `design-review` (skill, references) | skill `design-review` | before a redesign; review stage |
| `hooks/scripts/check-uipro.mjs` | `design-tokens/scripts/check-uipro.mjs` | design-tokens step 0 |
| `danh-method/references/principles.md` | `references/principles.md` | the reasons behind the rules; settles apparent conflicts |
| `danh-method/references/design-workflow.md` | `references/design-workflow.md` | design stages 1 to 6 in full |
| `feature-spec/references/structural-checklist.md` | `references/structural-checklist.md` | plan: structure decisions |
| `feature-spec/references/user-flow-template.md` | `references/user-flow-template.md` | plan: routes, tasks, step counts in the design brief |
| `feature-spec/references/data-invariants-template.md` | `references/data-invariants-template.md` | plan: any change that writes data |
| `execute-tasks/references/failure-taxonomy.md` | `references/failure-taxonomy.md` | build: classify a failure before fixing |
| `execute-tasks/references/git-safety.md` | `references/git-safety.md` | build: branches, worktrees, shared environments |
| `review-report/references/review-convergence.md` | `references/review-convergence.md` | review of an L change |
| `review-report/references/regression-checklist.md` | `references/regression-checklist.md` | review and acceptance |
| `review-report/references/report-formats.md` | `references/report-formats.md` | every report |
| `review-report/references/review-package-template.md` | `references/review-package-template.md` | ship: what the owner receives |
| `prompt-contract/references/handoff-template.md` | `references/handoff-template.md` | unattended work, end of session |
| `project-setup/references/operator-profile-template.md` | `references/operator-profile-template.md` | onboarding a person to a repo |

## Terms

| In an inherited file | Read as |
|---|---|
| Stage 1 to 3 (intake, brand, structure), PRD, USER_FLOW, GUIDANCE | sdlc's plan stage: the change's intent and spec, with the design brief |
| TASKS.md, prompts in `prompts/`, "prompt hợp đồng" | the change's plan, started through `/sdlc:start` |
| Stage 4, gate G1, "preview gate" | the design change and its approval |
| gate G0 | approval of the tokens (skill `design-tokens`) |
| Stage 5 and 6, ACCEPTANCE | the review stage; skill `design-review` mode B |
| G3, "owner review", "gói review" | the pull request and the owner's review |
| `features/<feature>/...` | `.sdlc/.work/design/<change>/` while working; `knowledge/design/<screen>/` once approved |
| `design-system/tokens.html`, `TOKENS-NOTES.md` | `knowledge/design/tokens/` |
| `process/project.md` | `docs/sdlc/design-system.md` for design choices; `.sdlc/config.json` for commands |
| `process/operator-<name>.md` | `knowledge/people/<name>.md` |
| `audits/` | `knowledge/audits/` |
| "repo spec" | the product repo itself: `docs/sdlc/` and `knowledge/` |
| tracks Nhẹ, Vừa, Đủ | S, M, L |
| "người phụ trách sản phẩm" | the product lead |
| "người điều phối" | the session running the sdlc change |
| "agent design", `design-prototyper` and the other named agents | whoever does that part; sdlc's own reviewers and orchestration where they exist |
| verify-kit, `verify --pr`, tiers | the commands in `.sdlc/config.json`; the full `test` command before a pull request |
| spec-guard, spec-lock, `@spec`, Spec Issue, BLOCKED-SPEC | sdlc's locked tests; a locked test that disagrees with the spec is raised to the user, never edited to pass |
| HANDOFF | the handoff sdlc keeps for the change, in the shape of `handoff-template.md` |
| codes such as A3.1, A5.1, D1, D2, W15, B6 | decision numbers from the original project; the rule beside them is what counts |
| Superpowers skills (`writing-plans` and so on) | sdlc's adapted copy under the `sdlc:` name where one exists, otherwise the matching sdlc step |

## Not inherited, and why

| Part | Reason |
|---|---|
| Skills `feature-spec`, `execute-tasks`, `scenario-tests`, `subagent-orchestration`, `prompt-contract`, `project-setup`, `danh-method` as pipelines | sdlc owns plan, build, test locking, orchestration and setup. Their rules that sdlc lacks are in the skill `runbook` and the references above. |
| verify-kit | Retired in favour of sdlc's verification. Its honest-status rule is kept in the runbook. |
| spec-guard and spec-lock scripts | sdlc locks tests itself. |
| Hooks `guard-git`, `guard-spec-tests`, `pipeline-nudge`, `check-superpowers` | sdlc's own guardrails and stepper cover destructive Git, protected tests and next-step prompts. |
| The six agent definitions | sdlc has its own reviewers and orchestration; two sets would disagree. |
| `portable/AGENTS.md`, `portable/GEMINI.md` | Other tools read each repo's own rules, which `runbook-setup` writes, and sdlc's block in `AGENTS.md`. |
| PRD, TASKS, GUIDANCE, scenario and prompt templates | sdlc's intent, spec and plan take their place. |
