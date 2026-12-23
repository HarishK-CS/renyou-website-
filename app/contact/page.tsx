import Shell, { subMeta } from "@/components/v4/Shell";
import { config } from "@/content/site";

export const metadata = subMeta("Contact", "Contact Renyou support and our grievance officer.", "/contact");

export default function V4Contact() {
  return (
    <Shell eyebrow="Contact" title="We're here" accent="to help." lead="Write to us and a person on our team will get back to you.">
      <div className="xpg-body">
        <div className="wrap">
          <div className="xcards">
            <div className="xcard rin"><h2>Support</h2><p>Questions about your account, calls or payments.</p><p><a className="xlink" href={`mailto:${config.supportEmail}`}>{config.supportEmail}</a></p></div>
            <div className="xcard rin"><h2>Grievance officer</h2><p><a className="xlink" href={`mailto:${config.supportEmail}?subject=Grievance`}>{config.supportEmail}</a></p></div>
            <div className="xcard rin"><h2>Company</h2><p>{config.company}</p><p>{config.address}</p></div>
          </div>
        </div>
      </div>
    </Shell>
  );
}
