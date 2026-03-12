"use client"

type Experience = {
company:string
position:string
year:string
logo:string
details:string[]
}

export default function ExperienceModal({
experience,
onClose
}:{
experience:Experience | null
onClose:()=>void
}){

if(!experience) return null

return(

<div className="modal-overlay">

<div className="modal-card">

<h4 className="modal-company">
{experience.position}
</h4>

<p className="modal-sub">
{experience.company} • {experience.year}
</p>

<ul className="modal-list">

{experience.details.map((item,i)=>(
<li key={i}>{item}</li>
))}

</ul>

<button
className="btn-primary"
onClick={onClose}
>
Close
</button>

</div>

</div>

)

}