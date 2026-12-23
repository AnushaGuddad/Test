// HLP-18 (TC-HLP-18): the questions Ask the app's answers are measured with, across all areas and ways of asking.
// want: the places that answer the question — a heading id of the User guide, 'c:<Area>' (the concept "<Area> concept"),
// 'page:<id>' or 'settings:<tab>[:<section>]' (a Go to of a guidance answer). both: a comparison; each side is a list of
// places, and one of each must be shown. Every third question of the list is held out: the ranking is not tuned on it.
const q = (kind, question, ...want) => ({ kind, question, want })
const diff = (question, ...both) => ({ kind: 'difference', question, want: both.flat(), both })
const all = [
  // How do I …
  q('how', 'How do I create a new feature?', 'create-a-feature'),
  q('how', 'how do i enter my planned hours for this month', 'write-your-time-time-writing', 'page:activities'),
  q('how', 'How do I add a stream?', 'streams-and-added-streams'),
  q('how', 'how can I move my stories to the current sprint', 'sprint-check', 'c:Sprint check'),
  q('how', 'How do I close a user story?', 'edit-and-close-work'),
  q('how', 'how to export a page to pdf', 'export-pdf'),
  q('how', 'How do I send the dashboard to a colleague who does not have the app?', 'publish-interactive-html', 'publish-a-report-page', 'c:PDF and interactive HTML'),
  q('how', 'How do I change the order of the menu?', 'how-to-change-the-order-of-groups-and-pages'),
  q('how', 'how do I upload rows from excel', 'add-and-update-many-rows-from-excel-bulk-upload'),
  q('how', 'How do I import a Windchill export?', 'windchill-exports'),
  q('how', 'how do I add a column that calculates a date', 'formula-columns'),
  q('how', 'How do I write my PI review?', 'write-the-pi-review-in-the-app-from-pi-264', 'c:My PI Review'),
  q('how', 'How do I see the app as another person?', 'view-as-admins', 'c:View as'),
  q('how', 'how do I add a chart to my dashboard', 'edit-my-dashboard'),
  q('how', 'how do I hand over all releases of one QE to another QE', 'replace-a-value-in-a-column'),
  q('how', 'How do I give someone more rights?', 'people--access', 'role-rights', 'c:Access and roles'),
  q('how', 'how do i add several people to a role at once', 'people--access', 'role-rights'),
  q('how', 'How do I make the text bigger?', 'theme-and-zoom', 'look--feel'),
  // Where is …
  q('where', 'Where can I see who is overloaded?', 'team-capacity', 'team-overview', 'c:Team Capacity', 'page:overview'),
  q('where', 'where do I set the dates when a month closes', 'capacity--time', 'c:Periods and month locks', 'settings:capacity:locks'),
  q('where', 'Where do I find the list of releases that were counted?', 'pulse-check', 'c:Counted releases'),
  q('where', 'where is the powerpoint for the monthly call', 'monthly-pack', 'c:Monthly pack'),
  q('where', 'Where are user story templates?', 'your-own-user-story-templates', 'settings:epics:templates'),
  q('where', 'where can I see stories without an owner', 'backlog-health', 'c:Backlog Health'),
  q('where', 'Where do I record a risk?', 'risks-improvements-and-ai-initiatives', 'c:Risks, Improvements and AI Initiatives', 'page:risks'),
  q('where', 'where do I see what changed in the last version', 'about-this-guide', 'c:Documentation'),
  q('where', 'where is my data stored', 'troubleshooting-and-faq', 'updates-of-the-desktop-app', 'connect-git-storage', 'three-things-to-know', 'c:Git storage and shared setup'),
  // Why …
  q('why', 'Why is the save button greyed out?', 'why-is-a-button-greyed-out', 'page:activities', 'local'),
  q('why', 'why is Create Features disabled', 'release-pages-per-stream', 'c:Epic for created Features', 'c:Feature setup and bulk creation'),
  q('why', 'Why can I not change last month?', 'write-your-time-time-writing', 'c:Periods and month locks', 'page:activities'),
  q('why', 'why is everything read only', 'read-only-until-the-roles-are-loaded', 'troubleshooting-and-faq', 'local'),
  q('why', 'Why does a row say being edited by someone', 'troubleshooting-and-faq', 'row-locks-and-timeouts'),
  q('why', 'why is my task marked ad-hoc', 'write-your-time-time-writing', 'team-capacity', 'c:Ad-hoc work', 'c:Periods and month locks', 'c:Time Writing'),
  q('why', 'Why do I get a 401 error?', 'troubleshooting-and-faq'),
  q('why', 'why is my release not counted in pulse check', 'pulse-check', 'c:Counted releases', 'c:Completed and Supported'),
  q('why', 'Why is a tool overdue?', 'tool-validations-master-list-and-expiry', 'c:Tool Validations'),
  // What is …
  q('what', 'What is a broadcast?', 'broadcasts', 'c:Broadcasts'),
  q('what', 'what does supported mean', 'c:Completed and Supported', 'release-pages-per-stream'),
  q('what', 'What is utilization?', 'c:Utilization'),
  q('what', 'what are on-demand pages', 'on-demand-pages', 'c:On-Demand pages'),
  q('what', 'What is a calculation profile?', 'capacity--time', 'c:Calculation profiles'),
  q('what', 'what is a snapshot for', 'c:Snapshots'),
  q('what', 'What are background jobs?', 'background-jobs', 'c:Background jobs'),
  q('what', 'what is the milestone sprint update', 'digital-platform-milestone-sprints', 'c:Digital Platform milestone Sprints'),
  q('what', 'What are design defaults?', 'look--feel', 'c:Design defaults'),
  q('what', 'what is a co-owner', 'pages--reports', 'c:Co-owners and page rights'),
  q('what', 'What does the scrum master see?', 'what-each-role-can-do', 'c:Access and roles'),
  q('what', 'what is a connection preset', 'streams-and-added-streams', 'c:Connections and presets', 'c:Git storage and shared setup'),
  // Difference between …
  diff('difference between completed and supported', ['c:Completed and Supported']),
  diff('What is the difference between Team overview and Team Capacity?', ['team-overview', 'c:Team overview'], ['team-capacity', 'c:Team Capacity']),
  diff('snapshot vs backup', ['c:Snapshots']),
  diff('My PI Review or PI Review?', ['c:My PI Review'], ['pi-review', 'c:PI Review']),
  diff('Compare Insights with a dashboard', ['insights-charts-kpi-cards-and-narratives', 'c:Insights'], ['on-demand-dashboards', 'c:On-Demand Dashboards', 'my-dashboard', 'c:My dashboard']),
  diff('how is a PAT different from a GitHub token', ['c:PAT and GitHub token']),
  diff('difference between planned and actual hours', ['c:Time Writing', 'write-your-time-time-writing', 'c:Periods and month locks', 'c:Utilization']),
  diff('Backlogs versus My Tasks', ['the-qms-0025-backlog', 'c:Backlogs and QMS-0025'], ['my-tasks-board', 'c:My Tasks [Board]']),
  diff('risk vs improvement', ['c:Risks, Improvements and AI Initiatives', 'risks-improvements-and-ai-initiatives']),
  // Misspelled
  q('typo', 'how do I add a brodcast', 'broadcasts', 'settings:pages:broadcasts'),
  q('typo', 'montly pack download', 'monthly-pack', 'c:Monthly pack'),
  q('typo', 'where is backlog helth', 'backlog-health', 'c:Backlog Health', 'page:health'),
  q('typo', 'conect azure devops', 'connect-azure-devops-one-pat-per-server'),
  q('typo', 'what is a calender lock for the month', 'c:Periods and month locks', 'capacity--time', 'write-your-time-time-writing'),
  q('typo', 'tool validatoin due date', 'tool-validations-master-list-and-expiry', 'c:Tool Validations'),
  q('typo', 'upload excell template', 'add-and-update-many-rows-from-excel-bulk-upload'),
  q('typo', 'pusle check periods', 'pulse-check', 'c:Pulse Check'),
  q('typo', 'edit slected rows', 'edit-selected-rows'),
  // Abbreviations
  q('abbreviation', 'what is DP', 'c:Release streams', 'release-pages-per-stream', 'c:Streams and Release details'),
  q('abbreviation', 'CP releases', 'release-pages-per-stream', 'c:Release streams'),
  q('abbreviation', 'what is IOCC', 'c:Release streams', 'release-pages-per-stream'),
  q('abbreviation', 'how is IEN counted', 'streams-and-added-streams', 'c:Release streams', 'pulse-check'),
  q('abbreviation', 'what is a PI', 'c:PI and Sprint'),
  q('abbreviation', 'what is DoD', 'c:Definition of Done'),
  q('abbreviation', 'TW lock dates', 'c:Periods and month locks', 'capacity--time', 'write-your-time-time-writing'),
  q('abbreviation', 'who is the PO of an epic', 'c:PO & Team mapping', 'write-the-pi-review-in-the-app-from-pi-264', 'settings:mappings:owners'),
  q('abbreviation', 'PAT expired', 'troubleshooting-and-faq', 'connect-azure-devops-one-pat-per-server', 'c:PAT and GitHub token', 'pat'),
  // Short, a few words
  q('short', 'bulk edit people', 'people--access'),
  q('short', 'dark mode', 'theme-and-zoom', 'look--feel'),
  q('short', 'sick leave', 'leave-and-holidays', 'page:activities'),
  q('short', 'historical hours', 'data--history', 'c:Data & history', 'settings:storage:history'),
  q('short', 'pivot table', 'add-a-chart-or-table'),
  q('short', 'update desktop app', 'updates-of-the-desktop-app', 'c:Desktop app'),
  q('short', 'hide a column', 'column-options-show-hide-and-move-columns', 'save-view-for-everyone', 'set-up-columns'),
  q('short', 'demo data', 'try-it-with-the-synthetic-sample', 'c:Synthetic sample', 'settings:storage:sample'),
  q('short', 'reminder PI review', 'pi-review', 'c:PI Review setup'),
  // Long, in own words
  q('long', 'I have just started in the team, what do I need to set up before I can see any data?', 'the-get-started-pop-up', 'connect-azure-devops-one-pat-per-server', 'connect-git-storage', 'open-the-app'),
  q('long', 'My colleague left the company, how do I take them out of the capacity from their last day?', 'people--access', 'c:PO & Team mapping'),
  q('long', 'Our team wants its own table to track supplier issues with a few drop-down columns, how do we make that?', 'pages--reports', 'on-demand-pages', 'set-up-columns', 'c:On-Demand pages', 'c:Pages & reports'),
  q('long', 'I want everyone to see the same columns in a table the first time they open it', 'save-view-for-everyone', 'save-view-for-everyone-tables', 'c:View for everyone'),
  q('long', 'can the notice at the top of every page be shown only to some roles for a week', 'broadcasts', 'c:Broadcasts'),
  q('long', 'We need the QE of each release filled in when we create features in bulk, where does it come from?', 'release-pages-per-stream', 'c:Feature setup and bulk creation'),
  q('long', 'I want to book hours on the story I work on instead of one task for the whole feature', 'track-hours-per-user-story', 'c:Hours per User Story'),
  q('long', 'which releases of digital platform are matched to a feature in our backlog and how sure is the match', 'c:Feature matching', 'release-pages-per-stream'),
  q('long', 'The figures on the page are old, how do I get the latest data from azure?', 'the-top-bar', 'c:Data refresh', 'background-jobs', 'c:Background jobs'),
]
export const questions = all.map((entry, at) => ({ ...entry, heldOut: at % 3 === 2 }))

// The places an answer shows, in order: what a person sees first is places[0].
export function placesOf(reply, guide) {
  if (reply.kind === 'guidance') return [...reply.targets.map((target) => target.kind === 'page' ? [`page:${target.page}`] : [`settings:${target.tab}`, ...(target.section ? [`settings:${target.tab}:${target.section}`] : [])]), ...(reply.targets.length ? [] : [[/^Current page/.test(reply.source) ? 'local' : /Connect Azure DevOps/.test(reply.source) ? 'pat' : reply.source]])]
  if (reply.kind !== 'passages') return []
  return reply.hits.map(({ passage }) => passage.file !== guide ? [passage.title] : [passage.anchor, `c:${passage.title.replace(/ concept$/, '')}`])
}
// first: the first answer is a wanted one (a comparison: every side is among the first answers shown at once);
// top: a wanted one is among the three (every side of a comparison).
export function score(reply, entry, guide = 'USER-GUIDE.md') {
  const places = placesOf(reply, guide), hit = (place, want) => Boolean(place?.some((key) => want.includes(key)))
  const shown = places.slice(0, reply.compared ? entry.both?.length ?? 1 : 1), top = places.slice(0, 3)
  const sides = entry.both ?? [entry.want]
  return { first: sides.every((want) => shown.some((place) => hit(place, want))), top: sides.every((want) => top.some((place) => hit(place, want))) }
}
