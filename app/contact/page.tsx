import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import { config } from "@/content/site";

export const metadata: Metadata = { title: "Contact", description: "Contact Renyou support and our grievance officer.", alternates: { canonical: "/contact" } };

export default function Contact() {
  return (
    <div className="page wrap">
      <PageHead eyebrow="Contact" title="We're here to help." lead="Write to us and a person on our team will get back to you." />
      <div className="grid">
        <div className="card tilt rv"><h2 style={{ fontSize: 20, fontWeight: 500 }}>Support</h2><p>Questions about your account, calls or payments.</p><a className="link" href={`mailto:${config.supportEmail}`}>{config.supportEmail}</a></div>
        <div className="card tilt rv" style={{ ["--d" as string]: "0.08s" }}><h2 style={{ fontSize: 20, fontWeight: 500 }}>Grievance officer</h2><p>{config.grievanceOfficer}</p><a className="link" href={`mailto:${config.supportEmail}?subject=Grievance`}>{config.supportEmail}</a></div>
        <div className="card tilt rv" style={{ ["--d" as string]: "0.16s" }}><h2 style={{ fontSize: 20, fontWeight: 500 }}>Company</h2><p>{config.company}</p><p>{config.address}</p></div>
      </div>
    </div>
  );
}
