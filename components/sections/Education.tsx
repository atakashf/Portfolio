"use client"

export default function Education(){

const timeline = [

{
date:"Sep 2022 – Nov 2026",
title:"BINUS University",
desc:"Double Degree in Information Systems and Entrepreneurship (Business Creation). GPA 3.63/4.00. Focus on digital product development, information systems, and data-driven business strategy. Thesis: Factors Influencing Intention to Use E-Commerce in Indonesia."
},

{
date:"Jun 2025 – Jan 2026",
title:"RevoU – Full Stack Software Engineering",
desc:"Built an end-to-end Villa Management System independently, covering frontend, backend, and system integration to solve issues such as double booking, fragmented financial tracking, and lack of operational visibility."
},

{
date:"Jul 2018 – Jul 2022",
title:"SMKN 3 Malang",
desc:"Selected as a Fashion Designer for several runway events including Malang Fashion Runway, Malang Fashion Week, and Jogja Fashion Week."
}
]

return(

<section className="section-wrapper">

<div className="denim-section">

<h2 className="section-title">
Educational Journey
</h2>

<div className="timeline">

{timeline.map((item,i)=>(

<div
key={i}
className={`timeline-item ${i % 2 === 0 ? "left" : "right"}`}
>

<div className="timeline-card">

<span className="timeline-date">
{item.date}
</span>

<h3 className="timeline-title">
{item.title}
</h3>

<p className="timeline-desc">
{item.desc}
</p>

</div>

</div>

))}

</div>

</div>

</section>

)

}