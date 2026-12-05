import Hero from "./components/Hero";
import { SEEN_KEY } from "./components/intro-key";

// Runs before the page paints, so return visitors go straight to the finished drawing.
const markReturnVisit = `try{if(localStorage.getItem("${SEEN_KEY}"))document.documentElement.classList.add("intro-seen")}catch(e){}`;

export default function Home() {
  return (
    <main className="flex-1">
      <script dangerouslySetInnerHTML={{ __html: markReturnVisit }} />
      <Hero />
    </main>
  );
}
