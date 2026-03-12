"use client"

export default function Skills(){

const skillGroups = [

{
title:"Frontend",
items:[
{ name:"TypeScript", icon:"https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg"},
{ name:"JavaScript", icon:"https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg"},
{ name:"React", icon:"https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"},
{ name:"Next.js", icon:"https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg"},
{ name:"Tailwind", icon:"https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg"}
]
},

{
title:"Backend",
items:[
{ name:"NestJS", icon:"https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-plain.svg"},
{ name:"PostgreSQL", icon:"https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg"},
{ name:"MySQL", icon:"https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg"},
{ name:"Prisma", icon:"https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg"}
]
},

{
title:"Tools",
items:[
{ name:"Figma", icon:"https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg"},
{ name:"Git", icon:"https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg"},
{ name:"Github", icon:"https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg"},
{ name:"Notion", icon:"https://cdn.jsdelivr.net/gh/devicons/devicon/icons/notion/notion-original.svg"},
{ name:"Draw.io", icon:"https://cdn.jsdelivr.net/gh/devicons/devicon/icons/drawio/drawio-original.svg"},
{ name:"Postman", icon:"https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg"},
{ name:"Miro", icon:"https://cdn.simpleicons.org/miro"},
{ name:"CapCut", icon:"https://cdn.simpleicons.org/capcut"}
]
},

{
title:"Cloud / Infrastructure",
items:[
{ name:"Vercel", icon:"https://cdn.simpleicons.org/vercel"},
{ name:"Netlify", icon:"https://cdn.simpleicons.org/netlify"},
{ name:"Railway", icon:"https://cdn.simpleicons.org/railway"},
{ name:"Supabase", icon:"https://cdn.simpleicons.org/supabase"}
]
}

]

const softSkills=[
"Analytical Thinking",
"Attention to Detail",
"Problem Solving",
"Communication",
"Cross-Functional Collaboration"
]

return(

<section className="section-wrapper">

<div className="denim-section">

<h2 className="section-title">
Technical Skills
</h2>

<div className="skills-grid-wrapper">

{skillGroups.map(group=>(

<div key={group.title} className="skills-card">

<h3 className="skills-title">
{group.title}
</h3>

<div className="skills-icons">

{group.items.map(skill=>(
<div
key={skill.name}
className="skill-icon"
title={skill.name}
>

<img src={skill.icon} alt={skill.name}/>

</div>
))}

</div>

</div>

))}

</div>

{/* Soft Skills */}

<div className="soft-skills">

{softSkills.map(skill=>(
<span key={skill} className="soft-badge">
{skill}
</span>
))}

</div>

</div>

</section>

)
}