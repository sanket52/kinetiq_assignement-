function SectionHead({kicker,title,desc,align='left'}){return <div className={`section-head ${align==='center'?'head-center':''}`}><div className="eyebrow"><span className="eyebrow-line"/>{kicker}</div><h2>{title}</h2>{desc&&<p>{desc}</p>}</div>}
export { SectionHead, SectionHead as SectionHeading };
