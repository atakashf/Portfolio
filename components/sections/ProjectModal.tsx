"use client"

import { useState, useEffect } from "react"

interface Project {
  title: string
  stack: string[]
  overview?: string

  quickActions?: {
    label: string
    url: string
  }[]

  features?: string[]
  role?: string[]
}

export default function ProjectModal({
  project,
  onClose
}:{
  project: Project | null
  onClose: () => void
}){

const [tab,setTab] = useState("overview")

/* ESC KEY CLOSE */

useEffect(()=>{

const handleEsc = (e:KeyboardEvent)=>{
if(e.key === "Escape"){
onClose()
}
}

document.addEventListener("keydown",handleEsc)

return ()=>document.removeEventListener("keydown",handleEsc)

},[onClose])

if(!project) return null

return(

<div
className="modal-overlay"
onClick={onClose}
>

<div
className="modal-card project-modal-card"
onClick={(e)=>e.stopPropagation()}
>

<h3 className="project-modal-title">
{project.title}
</h3>

{/* TABS */}

<div className="project-tabs">

<button
className={`project-tab ${tab==="overview"?"active":""}`}
onClick={()=>setTab("overview")}
>
Overview
</button>

<button
className={`project-tab ${tab==="features"?"active":""}`}
onClick={()=>setTab("features")}
>
Features
</button>

<button
className={`project-tab ${tab==="role"?"active":""}`}
onClick={()=>setTab("role")}
>
My Role
</button>

<button
className={`project-tab ${tab==="tech"?"active":""}`}
onClick={()=>setTab("tech")}
>
Tech Stack
</button>

</div>

{/* CONTENT */}

<div className="project-tab-content">

{tab==="overview" && (

<div className="tab-panel">

<p className="project-overview">
{project.overview}
</p>

{project.quickActions && (

<div className="project-actions">

{project.quickActions.map((btn,i)=>(
<a
key={i}
href={btn.url}
target="_blank"
className="btn-action-blue"
>

{btn.label}

</a>
))}

</div>

)}

</div>

)}

{tab==="features" && (

<ul className="feature-list">

{project.features?.map((f,i)=>(
<li key={i}>{f}</li>
))}

</ul>

)}

{tab==="role" && (

<ol className="role-list">

{project.role?.map((r,i)=>(
<li key={i}>{r}</li>
))}

</ol>

)}

{tab==="tech" && (

<div className="tech-stack-panel">

{project.stack.map((tech,i)=>(
<span key={i} className="tech-patch">
{tech}
</span>
))}

</div>

)}

</div>

{/* CLOSE BUTTON */}

<div className="modal-footer">


</div>

</div>

</div>

)

}