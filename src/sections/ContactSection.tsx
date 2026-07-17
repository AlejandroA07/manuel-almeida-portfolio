import { ArrowUpRight, Code2, Link2, Mail, MapPin } from 'lucide-react'
import { Reveal } from '../components/Reveal'
import { Section } from '../components/Section'
import type { ContactInfo, ContactSectionContent } from '../types/site'

export function ContactSection({ contact, content }: { contact: ContactInfo; content: ContactSectionContent }) {
  const iconFor = (label: string) => label === 'GitHub' ? Code2 : label === 'LinkedIn' ? Link2 : Mail
  return (
    <Section id="contact" title={content.title} eyebrow={content.eyebrow}>
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-zinc-950 p-7 text-white shadow-xl shadow-zinc-950/10 sm:p-10 lg:p-12">
          <div className="contact-orb" aria-hidden />
          <div className="relative max-w-3xl">
            <h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">{content.lead}</h3>
            <p className="mt-5 max-w-2xl text-pretty leading-relaxed text-zinc-300">{content.intro}</p>
            <p className="mt-6 inline-flex items-center gap-2 text-sm text-zinc-400"><MapPin className="h-4 w-4" aria-hidden />{contact.location}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {content.primaryLinks.map((link) => {
                const Icon = iconFor(link.label)
                return <a key={link.href} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 text-sm font-semibold transition hover:border-teal-400/50 hover:bg-teal-400/10 hover:text-teal-200" href={link.href} target={link.href.startsWith('mailto:') ? undefined : '_blank'} rel={link.href.startsWith('mailto:') ? undefined : 'noreferrer'}><Icon className="h-4 w-4" aria-hidden />{link.label}<ArrowUpRight className="h-3.5 w-3.5" aria-hidden /></a>
              })}
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
