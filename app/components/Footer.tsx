import { site } from "@/app/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <span>© {new Date().getFullYear()} {site.name}</span>
      <a href="#home">Back to top ↑</a>
    </footer>
  );
}
