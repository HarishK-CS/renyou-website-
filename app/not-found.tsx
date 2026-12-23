import Link from "next/link";
import Shell from "@/components/v4/Shell";

export default function NotFound() {
  return (
    <Shell eyebrow="404" title="This page went" accent="quiet." lead="We couldn't find what you were looking for.">
      <div className="xpg-body">
        <div className="wrap xpg-narrow xprose"><p><Link href="/">Back to Home</Link></p></div>
      </div>
    </Shell>
  );
}
