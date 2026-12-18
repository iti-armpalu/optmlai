/** Launch plans, shared by the homepage pricing section and /pricing. */
export type Plan = {
  name: string
  price: string
  per: string
  credits: string
  who: string
  popular: boolean
  cta: { label: string; href: string }
}

const waitlist = { label: "Join the waitlist", href: "#waitlist" }

export const PLANS: Plan[] = [
  { name: "Free", price: "$0", per: "", credits: "3 credits", who: "Try it on your next ad.", popular: false, cta: waitlist },
  { name: "Starter", price: "$5", per: "/month", credits: "10 credits", who: "A few ads a month.", popular: false, cta: waitlist },
  { name: "Standard", price: "$15", per: "/month", credits: "30 credits", who: "A new campaign every week.", popular: true, cta: waitlist },
  { name: "Growth", price: "$30", per: "/month", credits: "50 credits", who: "Always-on testing across channels.", popular: false, cta: waitlist },
  { name: "Agency", price: "Custom", per: "", credits: "Unlimited", who: "High volume or team access.", popular: false, cta: { label: "Book a demo", href: "/schedule-demo" } },
]
