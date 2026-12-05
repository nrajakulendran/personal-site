import AboutStory from "../components/AboutStory";
import { ABOUT_SVG } from "../components/about-drawing";
import "../components/about.css";

export const metadata = {
  title: "About · Nirusan Rajakulendran",
  description: "From Sri Lanka to Toronto, and the path from research to building products.",
};

export default function AboutPage() {
  return (
    <main className="about mx-auto grid w-full max-w-[1280px] flex-1 items-center gap-10 px-6 pt-8 pb-16 md:min-h-[calc(100svh-4rem)] md:grid-cols-2 md:gap-16 md:px-10 md:pt-10 md:pb-24">
      <div className="order-2 md:order-1">
        <AboutStory />
      </div>
      <div className="order-1 flex justify-center md:order-2">
        <div
          className="w-full max-w-[340px] md:max-w-[min(520px,calc((100svh-260px)*0.92))]"
          dangerouslySetInnerHTML={{ __html: ABOUT_SVG }}
        />
      </div>
    </main>
  );
}
