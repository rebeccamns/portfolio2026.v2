import { profile as p } from "@/data/profile";
import CopyMail from "@/components/CopyMail";
export const metadata = { title: "Contact — Rebecca Mansjhur" };
export default function Contact() {
  return (
    <div className="container page contact">
      <h1>Let’s talk.</h1>
      <p className="lead">Open to UI/UX and product design roles, internships, and software engineering opportunities. Based in {p.location}, open to remote.</p>
      <CopyMail email={p.email} />
      <div className="plinks">{Object.entries(p.links).map(([k, v]) => <a key={k} href={v} target="_blank" rel="noopener noreferrer">{k} <i>↗</i></a>)}</div>
    </div>
  );
}
