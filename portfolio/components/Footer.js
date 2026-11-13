import { profile as p } from "@/data/profile";
export default function Footer() {
  return (
    <footer>
      <div className="container foot">
        <span>© {new Date().getFullYear()} {p.name}</span>
        <span>{Object.entries(p.links).map(([k, v]) => <a key={k} href={v} target="_blank" rel="noopener noreferrer">{k}</a>)}</span>
      </div>
    </footer>
  );
}
