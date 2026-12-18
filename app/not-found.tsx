import Link from "next/link";

export default function NotFound() {
  return (
    <div className="center">
      <p className="big404 q grad-text" aria-hidden="true">404</p>
      <h1 className="q" style={{ fontSize: 32 }}>This page went quiet.</h1>
      <p className="lead">We couldn't find what you were looking for.</p>
      <Link className="btn" href="/">Back to Home</Link>
    </div>
  );
}
