import React from "react";
import { telemedixArchitecture as architecture } from "../data/telemedix";

// A responsive layered diagram built from HTML and CSS rather than a fixed-size
// image, so it reflows cleanly from phone to desktop and stays readable.
export default function ArchitectureDiagram() {
  const { client, serviceLayer, backend, services } = architecture;

  return (
    <figure className="arch" aria-labelledby="arch-caption">
      <figcaption id="arch-caption" className="arch__caption">
        High-level conceptual architecture. This is a generic illustration, not a
        verified internal system diagram.
      </figcaption>

      <div className="arch__layer arch__layer--client">
        <h3>{client.title}</h3>
        <div className="arch__groups">
          {client.groups.map((group) => (
            <div key={group.title} className="arch__group">
              <h4>{group.title}</h4>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="arch__connector" aria-hidden="true" />

      <div className="arch__layer arch__layer--service">
        <h3>{serviceLayer.title}</h3>
        <p>{serviceLayer.detail}</p>
      </div>

      <div className="arch__connector" aria-hidden="true" />

      <div className="arch__layer arch__layer--backend">
        <h3>{backend.title}</h3>
      </div>

      <div className="arch__connector" aria-hidden="true" />

      <ul className="arch__services" aria-label="Connected services">
        {services.map((service) => (
          <li key={service.title}>{service.title}</li>
        ))}
      </ul>
    </figure>
  );
}
