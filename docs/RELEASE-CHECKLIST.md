# Release gates

Local evidence for this candidate appears in [QA](TESTING.md). A checked local step does not imply the workflow ran on GitHub.

- [x] Compare the existing baseline and current release lineage.
- [x] Build the standalone file and run local arithmetic, UI and browser scenarios.
- [x] Document deployment, rollback, storage limits and third-party notices.
- [ ] Confirm rights to all historic contributions, assets and transitive runtimes. Review the proposed MIT grant.
- [ ] Inspect the branch diff against the actual repository, including existing assets and workflow settings.
- [ ] Confirm public reporting channels and private vulnerability reporting. Apply missing labels if desired.
- [ ] Verify real browser matrix, accessibility review and read-only CI on the PR.
- [ ] Squash merge after human review. Confirm matching Pages bytes and review on a phone.
- [ ] Tag a distinct ref, publish verified artifacts and checksums, then download and test them.
- [ ] Invite voluntary feedback and record real follow-up work.
