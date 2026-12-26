import type { Role } from './access.ts'
import type { Page } from './pages/registry.ts'

// NAV-106, NAV-107: the lead cards of Home. The most important pages of the person's roles come first, whatever menu group
// they are in; every other page stays in the quiet groups under them.
export const maxCards = 5

// Per role, most important first. The first page is the role's lead card.
export const rolePages: Record<Role, Page[]> = {
  'People Manager': ['teamcapacity', 'pulse', 'pireview', 'people', 'activities'],
  'Product Owner': ['pireview', 'board', 'health', 'pulse', 'teamcapacity'],
  'Scrum Master': ['health', 'board', 'bulk', 'teamcapacity', 'mywork'],
  'Tool Owner': ['teamcapacity', 'admin', 'pulse', 'health', 'activities'],
  Admin: ['teamcapacity', 'admin', 'pulse', 'health', 'activities'],
  'Team Member': ['activities', 'mywork', 'bulk', 'mypireview', 'mydash'],
}
const fillPages: Page[] = ['risks', 'docs']
// The order in which the roles of a person with several roles lead.
export const roleOrder = Object.keys(rolePages) as Role[]

/** The pages of the cards: the first page of each role held, then the rest of each role's list; only pages the person
 * may open, each once, at most five. Too few (or no role): filled from the Team Member's list, then Risks and Documentation. */
export function cardPages(roles: readonly Role[], allowed: (page: Page) => boolean): Page[] {
  const lists = roleOrder.filter((role) => roles.includes(role)).map((role) => rolePages[role].filter(allowed))
  const wanted = [...lists.flatMap((list) => list.slice(0, 1)), ...lists.flat(), ...[...rolePages['Team Member'], ...fillPages].filter(allowed)]
  return [...new Set(wanted)].slice(0, maxCards)
}

// The words and the icon (24 × 24 line drawing) of a card. lead: its title as the large first card.
export interface CardText { lead: string; detail: string; icon: string }
export const cardTexts: Partial<Record<Page, CardText>> = {
  activities: { lead: 'Book my time', detail: 'This month’s Tasks, planned and actual hours.', icon: 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M12 7v5l3 2' },
  mywork: { lead: 'Work on my tasks', detail: 'Your open items; close them here.', icon: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01' },
  bulk: { lead: 'Check my Sprint', detail: 'Move stories out of past Sprints and check states.', icon: 'M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5' },
  mypireview: { lead: 'Write my PI review', detail: 'Your Features of the PI and their reviews.', icon: 'M4 5h16v11H8l-4 4zM8 9h8M8 12h5' },
  mydash: { lead: 'See my month', detail: 'Your hours, open work and releases in one view.', icon: 'M4 13a8 8 0 0 1 16 0M12 13l4-4M4 17h16' },
  teamcapacity: { lead: 'Check team capacity', detail: 'Available, planned and actual hours of the team.', icon: 'M4 20h16M7 20v-7M12 20V5M17 20v-10' },
  pulse: { lead: 'See the releases', detail: 'Last month’s and this month’s releases.', icon: 'M3 12h4l3-7l4 14l3-7h4' },
  pireview: { lead: 'Review the PI', detail: 'The Features of a PI and their reviews.', icon: 'M4 6h16v14H4zM4 10h16M9 3v4M15 3v4' },
  people: { lead: 'See the team', detail: 'Region, role, reporting line and dates.', icon: 'M9 11a3.5 3.5 0 1 0 0-7a3.5 3.5 0 0 0 0 7M3 20c0-4 3-6 6-6s6 2 6 6M16 5a3 3 0 0 1 0 6M18 14c2 .7 3 2.600 3 6' },
  board: { lead: 'Plan the backlog', detail: 'Epics, Features, User Stories and Tasks.', icon: 'M4 6h16M8 12h12M12 18h8' },
  health: { lead: 'Check the backlog', detail: 'Old Sprints, missing DoD and unassigned work.', icon: 'M12 3l8 3v6c0 5-3.500 8-8 9c-4.500-1-8-4-8-9V6zM9 12l2 2l4-4' },
  risks: { lead: 'Follow the risks', detail: 'Every risk recorded, with who recorded it.', icon: 'M6 21V4h11l-2 4l2 4H6' },
  docs: { lead: 'Read the documents', detail: 'User guide, requirements and test plan.', icon: 'M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7' },
  admin: { lead: 'Set up the app', detail: 'Streams, people, capacity, pages and history.', icon: 'M4 7h9M19 7h1M4 17h1M11 17h9M16 4.500a2.500 2.500 0 1 0 0 5a2.500 2.500 0 0 0 0-5M8 14.500a2.500 2.500 0 1 0 0 5a2.500 2.500 0 0 0 0-5' },
}
export interface HomeCard { page: Page; name: string; text: CardText; open: () => void }
// What a card shows from the loaded data; nothing while the data is not loaded (never a false zero).
export interface HomeFigure { chip?: string; warn?: boolean; line?: string; done?: number; of?: number }
export type HomeFigures = Partial<Record<Page, HomeFigure>>
