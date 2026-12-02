"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "./icon";

export function ServiceOfferings({ services }: { services: readonly { slug: string; title: string }[] }) {
  const [paused, setPaused] = useState(false);

  return <nav className={`service-offerings${paused ? " is-paused" : ""}`} aria-label="Services offered">
    <div className="service-offerings-viewport" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.scrollLeft = 0; }}>
      <div className="service-offerings-track">
        <ul className="service-offerings-list">{services.map(service => <li key={service.slug}><Link href={`/services/${service.slug}/`}><span className="service-offering-check"><Icon name="check" /></span>{service.title}</Link></li>)}</ul>
        <ul className="service-offerings-list" aria-hidden="true">{services.map(service => <li key={service.slug}><Link href={`/services/${service.slug}/`} tabIndex={-1}><span className="service-offering-check"><Icon name="check" /></span>{service.title}</Link></li>)}</ul>
      </div>
    </div>
    <button className="service-banner-toggle" type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Resume service banner" : "Pause service banner"} title={paused ? "Resume service banner" : "Pause service banner"}><Icon name={paused ? "play" : "pause"} /></button>
  </nav>;
}
