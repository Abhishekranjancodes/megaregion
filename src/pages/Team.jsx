import React from 'react'
import useReveal from '../components/useReveal'
import './Team.css'

const principalInvestigators = [
  {
    name: 'Prof. Abdul Rawoof Pinjari, Ph.D.',
    role: 'Professor and Chair, CiSTUP | Joint Faculty, RBCCPS',
    dept: 'Indian Institute of Science (IISc), Bangalore',
    details: [
      'Centre for Infrastructure, Sustainable Transportation and Urban Planning (CiSTUP)',
      'Robert Bosch Centre for Cyber Physical Systems (RBCCPS)',
    ],
    links: {
      website: 'https://cistup.iisc.ac.in/CiSTUP_Website/pages/people/chairs.php',
      linkedin: 'https://www.linkedin.com/in/abdulrawoofpinjari/',
    },
    photo: '/images/APR.png',
    initials: 'AP',
  },
  {
    name: 'Prof. Srinath Srinivasa, Ph.D.',
    role: 'Professor & Head, Web Science Lab | Dean (R&D) 2017–2026',
    dept: 'International Institute of Information Technology Bangalore (IIIT-B)',
    details: ['Web Science Lab, IIIT Bangalore'],
    links: {
      website: 'https://www.iiitb.ac.in/faculty/srinath-srinivasa',
      weblab: 'https://wsl.iiitb.ac.in/srinath-srinivasa/',
      linkedin: 'https://www.linkedin.com/in/srinathsrinivasa/',
    },
    photo: '/images/Srinath_Srinivasa_.jpg',
    initials: 'SS',
  },
]

const projectTeam = [
  {
    name: 'Dr. Anusheya M.',
    role: 'Postdoctoral Research Associate',
    dept: 'Bengaluru Science and Technology Cluster, IISc',
    affiliation: 'Research Associate',
    links: {
      linkedin: 'https://linkedin.com/in/anusheya?originalSubdomain=in',
    },
    photo: '/images/anusheya1.jpeg',
    initials: 'AM',
  },
  {
    name: 'Ashashree Sarma',
    role: 'MS by Research, IIIT Bangalore | Project Fellow, BeST Cluster',
    dept: 'International Institute of Information Technology Bangalore (IIIT-B)',
    affiliation: 'Project Fellow',
    links: {
      linkedin: 'https://www.linkedin.com/in/ashashree17321/',
      weblab: 'https://wsl.iiitb.ac.in/ashashree-sarma/',
    },
    photo: '/images/ashashree.jpeg',
    initials: 'AS',
  },
]

const collaborators = [
  {
    name: 'Dr. Chandrima Mukhopadhyay, Ph.D.',
    role: 'RSA Fellow | Independent Consultant',
    dept: 'Domain Expert',
    details: [
      'Editor, Mentored Early Career Section, RSRS',
      'Co-editor, Routledge Handbook of Southern Urbanism(s)',
    ],
    links: {
      linkedin: 'https://www.linkedin.com/in/chandrima-mukhopadhyay-phd-2ba81371/',
      mit: 'https://malaysiacities.mit.edu/dr-chandrima-mukhopadhyay/',
    },
    photo: '/images/chandrimaMukhopadhyay.jpg',
    initials: 'CM',
  },
]

const pastMembers = [
  {
    name: 'Dr. Rahisha Thottolil',
    role: 'Associate Urban Data Scientist',
    dept: 'International Institute of Information Technology Bangalore (IIIT-B)',
    links: {
      scholar: 'https://scholar.google.com/citations?user=_aeYigoAAAAJ&hl=en',
      linkedin: 'https://www.linkedin.com/in/rahisha/',
    },
    photo: '/images/rahisha.jpg',
    initials: 'RT',
  },
]

const contact = {
  name: 'Dr. Nidhya Nadarajan Joghee',
  role: 'Project Manager – Strategy',
  dept: 'Bengaluru Science and Technology Cluster, IISc',
  linkedin: 'https://www.linkedin.com/in/dr-nidhya-nadarajan-joghee-phd-01902138/',
  email: 'nidhya.nadarajan@bestkc.in',
  photo: '/images/nidhya.jpg',
  initials: 'NJ',
}


const BASE = import.meta.env.BASE_URL

function PhotoPlaceholder({ initials, size = 'md', photo }) {
  if (photo) {
    // Prepend BASE_URL so paths work regardless of Vite's base config
    const src = photo.startsWith('http') ? photo : `${BASE}${photo.replace(/^\//, '')}`
    return (
      <div className={`photo-placeholder photo-placeholder--${size}`}>
        <img src={src} alt={initials} className="photo-placeholder__img" />
      </div>
    )
  }
  return (
    <div className={`photo-placeholder photo-placeholder--${size}`} aria-label="Photo placeholder">
      <span className="photo-placeholder__initials">{initials}</span>
      <span className="photo-placeholder__label">Photo</span>
    </div>
  )
}

function LinkBadge({ href, label, icon }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="link-badge">
      {icon && <span className="link-badge__icon">{icon}</span>}
      {label}
    </a>
  )
}


function PICard({ pi, delay }) {
  const r = useReveal(delay)
  return (
    <div ref={r} className="fade-up pi-card">
      <PhotoPlaceholder initials={pi.initials} size="lg" photo={pi.photo} />
      <div className="pi-card__body">
        <h3 className="member-name">{pi.name}</h3>
        <p className="member-role">{pi.role}</p>
        <p className="member-dept">{pi.dept}</p>
        {pi.details && (
          <ul className="member-details">
            {pi.details.map((d, i) => <li key={i}>{d}</li>)}
          </ul>
        )}
        <div className="member-links">
          {pi.links.website && <LinkBadge href={pi.links.website} label="Website" icon="🌐" />}
          {pi.links.weblab && <LinkBadge href={pi.links.weblab} label="Web Science Lab" icon="🔬" />}
          {pi.links.linkedin && <LinkBadge href={pi.links.linkedin} label="LinkedIn" icon="💼" />}
        </div>
      </div>
    </div>
  )
}

function TeamMemberCard({ member, delay }) {
  const r = useReveal(delay)
  return (
    <div ref={r} className="fade-up team-card">
      <PhotoPlaceholder initials={member.initials} size="md" photo={member.photo} />
      <h4 className="member-name">{member.name}</h4>
      <p className="member-role">{member.role}</p>
      <p className="member-dept">{member.dept}</p>
      {member.affiliation && (
        <span className="affiliation-badge">{member.affiliation}</span>
      )}
      <div className="member-links member-links--centered">
        {member.links.linkedin && <LinkBadge href={member.links.linkedin} label="LinkedIn" icon="💼" />}
        {member.links.weblab && <LinkBadge href={member.links.weblab} label="Web Lab" icon="🔬" />}
      </div>
    </div>
  )
}

function CollaboratorCard({ collaborator, delay }) {
  const r = useReveal(delay)
  return (
    <div ref={r} className="fade-up team-card">
      <PhotoPlaceholder initials={collaborator.initials} size="md" photo={collaborator.photo} />
      <h4 className="member-name">{collaborator.name}</h4>
      <p className="member-role">{collaborator.role}</p>
      <p className="member-dept">{collaborator.dept}</p>
      {collaborator.details && (
        <ul className="member-details member-details--centered">
          {collaborator.details.map((d, i) => <li key={i}>{d}</li>)}
        </ul>
      )}
      <div className="member-links member-links--centered">
        {collaborator.links.linkedin && <LinkBadge href={collaborator.links.linkedin} label="LinkedIn" icon="💼" />}
        {collaborator.links.mit && <LinkBadge href={collaborator.links.mit} label="MIT Profile" icon="🎓" />}
      </div>
    </div>
  )
}

function PastMemberCard({ member, delay }) {
  const r = useReveal(delay)
  return (
    <div ref={r} className="fade-up past-card">
      <PhotoPlaceholder initials={member.initials} size="sm" photo={member.photo} />
      <div className="past-card__body">
        <h4 className="member-name">{member.name}</h4>
        <p className="member-role">{member.role}</p>
        <p className="member-dept">{member.dept}</p>
        <div className="member-links">
          {member.links.scholar && <LinkBadge href={member.links.scholar} label="Google Scholar" icon="🎓" />}
          {member.links.linkedin && <LinkBadge href={member.links.linkedin} label="LinkedIn" icon="💼" />}
        </div>
      </div>
    </div>
  )
}


function SectionHeading({ title, delay }) {
  const r = useReveal(delay)
  return (
    <div ref={r} className="fade-up subsection-heading">
      <h3 className="subsection-title">{title}</h3>
      <div className="subsection-rule" />
    </div>
  )
}



export default function Team() {
  return (
    <div className="page">
      <section className="section section--alt">
        <div className="container">
          <p className="eyebrow">People</p>
          <h2 className="section-title">Research Team</h2>
          <div className="section-rule" />

          {/* Principal Investigators */}
          <SectionHeading title="Principal Investigators" delay={0} />
          <div className="pi-grid">
            {principalInvestigators.map((pi, i) => (
              <PICard key={i} pi={pi} delay={i * 100} />
            ))}
          </div>

          {/* Project Team */}
          <SectionHeading title="Project Team" delay={0} />
          <div className="team__grid">
            {projectTeam.map((m, i) => (
              <TeamMemberCard key={i} member={m} delay={i * 80} />
            ))}
          </div>

          {/* Collaborators */}
          <SectionHeading title="Collaborators" delay={0} />
          <div className="team__grid">
            {collaborators.map((c, i) => (
              <CollaboratorCard key={i} collaborator={c} delay={i * 80} />
            ))}
          </div>

          {/* Past Members */}
          <SectionHeading title="Past Members" delay={0} />
          <div className="past-grid">
            {pastMembers.map((m, i) => (
              <PastMemberCard key={i} member={m} delay={i * 80} />
            ))}
          </div>

          {/* Contact */}
          <SectionHeading title="Contact" delay={0} />
          <ContactCard />
        </div>
      </section>
    </div>
  )
}

function ContactCard() {
  const r = useReveal(0)
  return (
    <div ref={r} className="fade-up contact-card">
      <PhotoPlaceholder initials={contact.initials} size="md" photo={contact.photo} />
      <div className="contact-card__body">
        <h3 className="member-name">{contact.name}</h3>
        <p className="member-role">{contact.role}</p>
        <p className="member-dept">{contact.dept}</p>
        <div className="member-links">
          <LinkBadge href={contact.linkedin} label="LinkedIn" icon="💼" />
          <a href={`mailto:${contact.email}`} className="link-badge">
            <span className="link-badge__icon">✉️</span>
            {contact.email}
          </a>
        </div>
      </div>
    </div>
  )
}
