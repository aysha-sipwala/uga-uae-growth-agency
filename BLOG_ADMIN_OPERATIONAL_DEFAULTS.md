# BL-05 | Approved operational defaults

Owner-approved A01–H06. Module numbers refer to [S01–S16](BLOG_ADMIN_DESIGN_SPECIFICATION.md). Each rule constrains all entry points, including scheduled and bulk operations. The last column specifies an implementation consequence and observable acceptance check. H05 and H06 are approved targets subject to T14 and T18 proof. No technical guarantee or runtime result is implied.

## Group A | Editorial workflow and permissions

| ID | Approved behaviour | Modules | Required outcome |
|---|---|---|---|
| A01 | Administrator, Editor and Author roles. No custom role builder in version one. | S16 S02 | Reject a fourth role |
| A02 | Editor publication authority must be explicitly granted. | S16 S12 | Remove grant and deny direct activation immediately |
| A03 | Authors create and edit their own working articles, upload authorised media and submit for review. No direct publication. | S04 S05 S07 | Reject another author's draft and deny publishing |
| A04 | Editorial review workflow: Draft, In review, Approved or Changes requested. | S03 S04 S12 | Return with reasons and resubmit the changed version |
| A05 | Review is mandatory for authors. Administrators and authorised publishing editors may publish their own content after validation. | S05 S12 | Block unreviewed author release even through bulk actions |
| A06 | Optimistic editing conflict detection with recoverable unsaved work. No real-time collaborative editing in version one. | S05 S13 | Two saves from one base leave a recoverable conflict |

## Group B | Publication and scheduling

| ID | Approved behaviour | Modules | Required outcome |
|---|---|---|---|
| B01 | Saving never changes the active public revision. | S04 S05 S12 | Public response remains unchanged after draft save |
| B02 | Guided review and explicit confirmation for publication, public update and unpublication. | S04 S12 | Cancel at impact review and verify no route change |
| B03 | Schedule a specific immutable revision. | S12 S13 | Later edits do not change the queued version |
| B04 | One pending release per article in version one. Replacement requires confirmation. | S12 | Concurrent replacements leave one confirmed release |
| B05 | Manual publication or unpublication requires explicit resolution of an existing pending release. | S04 S12 | Reject an unresolved schedule collision |
| B06 | Failed activation preserves the previous public revision. Controlled retries for transient failures and separate infrastructure reconciliation recovery. | S12 S15 | Replay reconciliation without reactivating the release |

## Group C | Revisions, autosave and deletion

| ID | Approved behaviour | Modules | Required outcome |
|---|---|---|---|
| C01 | Debounced working-revision autosave with visible saving, saved and failed states. | S05 S13 | Lose connection, retain unsaved state and retry |
| C02 | Manual named checkpoints and automatic publication and scheduling snapshots. | S12 S13 | Identify checkpoint by actor, time and purpose |
| C03 | Coalesced autosave history with 30-day recoverable retention. | S05 S13 | Recover a coalesced entry inside the window |
| C04 | Preserve manual checkpoints, published revisions and scheduled revisions while the article is retained. No routine automatic pruning of protected history. | S07 S13 | Run retention sweep and retain protected references |
| C05 | Thirty-day trash recovery period, followed by eligibility for authorised permanent deletion rather than unconditional automatic destruction. | S04 S12 | Expiry alone never purges a record |
| C06 | Restoration creates a new working revision without silently publishing, restoring old permissions or replacing pending releases. | S04 S13 | Restore alongside newer live and scheduled versions |

## Group D | Editorial content and engagement

| ID | Approved behaviour | Modules | Required outcome |
|---|---|---|---|
| D01 | H2 and H3 table of contents by default, optional H4. Hide when fewer than two eligible headings exist. | S06 S08 | Remove a heading to leave one and suppress navigation |
| D02 | Accessible FAQ accordion by default, first item initially expanded, multiple items may be opened. Fully expanded alternative. | S08 S11 | Open two answers with keyboard and compare expanded mode |
| D03 | Hybrid manual-first related content, three by default, configurable from one to six. No unrelated filler. | S09 | Exclude duplicates and show fewer when matches run out |
| D04 | Fifteen service CTA templates and one general consultation template. Insert editable revision-specific copies. | S09 | Retire template and compare inserted copy |
| D05 | Deleted CTA placement anchors require explicit repositioning or disabling before publication. | S06 S09 S12 | Delete target and block until resolved |
| D06 | Automatic first-appearance citation numbering, reusable source records and protected deletion of referenced sources. | S06 S08 | Reorder repeated citations and reject referenced deletion |

## Group E | Media and editorial identities

| ID | Approved behaviour | Modules | Required outcome |
|---|---|---|---|
| E01 | Private originals and unpublished assets. Expose only authorised public derivatives or eligible published documents. | S07 S12 | Deny public original even after release |
| E02 | Media replacement creates a new version and changes only explicitly selected authorised working references. | S07 S13 | Replace one placement and compare untouched history |
| E03 | Block media deletion while referenced by working, published, scheduled or retained historical records. | S07 S12 S13 | Inject new dependency between inspection and confirmation |
| E04 | Parent and child categories with a maximum of three hierarchy levels and mandatory cycle prevention. | S14 | Reject fourth level and reparenting into descendants |
| E05 | One required primary category with optional additional categories. No silent reassignment. | S05 S14 | Reject missing primary and inspect affected secondaries |
| E06 | Prefer identity retirement or controlled reassignment over deletion. Preserve historical attribution and resolve protected dependencies. | S13 S14 | Retire identity while old attribution stays readable |

## Group F | SEO, social metadata and infrastructure

| ID | Approved behaviour | Modules | Required outcome |
|---|---|---|---|
| F01 | Self canonical, index and follow for eligible production content, large image preview and unrestricted snippet and video preview unless overridden. | S10 S15 | Inspect rendered directives and reject contradictory policy |
| F02 | Eligible category and author archives indexable by default, with explicit per-archive noindex controls. Search results remain noindex. | S10 S14 | Exclude noindex archive and keep search noindex |
| F03 | Platform-specific override, shared social metadata, eligible article metadata or image, then journal fallback. | S10 S11 S16 | Clear overrides successively and show supplying layer |
| F04 | Generate applicable semantic entities from validated visible content. No unrestricted executable markup. | S08 S11 | Reject executable input and omit hidden FAQ |
| F05 | Published article and archive slugs remain stable unless explicitly changed. Approved changes create validated 301 redirects. | S10 S14 S15 | Edit title without changing URL, then approve a rename |
| F06 | Automatic publication-driven reconciliation, blog-scoped 301/302/410 management, read-only XML inspection and existing website protection. | S12 S15 | Test Gone without Location and reject non-blog edits |

## Group G | Global configuration and inheritance

| ID | Approved behaviour | Modules | Required outcome |
|---|---|---|---|
| G01 | Asia/Dubai editorial display timezone and UTC authoritative stored timestamps. | S12 S16 | Display and reload the same UTC instant in Dubai |
| G02 | Nine articles per page by default, configurable to six, nine, twelve or fifteen. | S16 | Accept only the four configured sizes and check page boundaries |
| G03 | Reading time enabled by default, estimated at 220 words per minute with a minimum displayed value of one minute. | S05 S16 | Show one minute for a short article and hide when disabled |
| G04 | New article defaults apply prospectively. Existing inheriting working revisions may be updated explicitly. | S05 S16 | Compare new draft, inheriting draft and explicit value |
| G05 | No silent mutation of published article snapshots. Explicitly review and activate affected published changes. Journal-wide listing settings activate separately. | S12 S16 | Activate listing change and compare pinned versions |
| G06 | Configuration restoration creates a new reviewed configuration version while preserving article overrides, protected revisions and current security state. | S13 S16 | Restore previous defaults as a new version without session revival |

## Group H | Security and operational governance

| ID | Approved behaviour | Modules | Required outcome |
|---|---|---|---|
| H01 | Administrator-created accounts only, using expiring single-use enrollment invitations. | S01 S16 | Reject expired and replayed invitation |
| H02 | Required authenticator-based MFA for all editorial roles, with securely managed single-use recovery codes. | S01 S16 | Require second factor after reset and reject reused recovery code |
| H03 | Sensitive operations require reauthentication, impact inspection, explicit confirmation and server-side revalidation. | S12 S15 S16 | Reject stale confirmation after a dependency change |
| H04 | Prevent removal, suspension or demotion of the last usable administrator. | S16 | Reject concurrent changes that would leave no usable admin |
| H05 | Minimum 12-month security and administrative audit retention as the approved operational target, subject to privacy and storage feasibility review. | S16 | Demonstrate redacted audit retrieval for the target interval |
| H06 | Approved recovery targets: RPO of 24 hours and RTO of four hours, subject to verified hosting and backup capabilities. | S16 | Time a matched database and asset recovery against both objectives |
