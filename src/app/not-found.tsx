import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-ivory pt-24">
      <div className="container-luxe">
        <p className="eyebrow">404</p>
        <h1 className="display-xl mt-6">This space is <em className="text-walnut">still empty.</em></h1>
        <p className="mt-6 max-w-md text-muted">The page you were looking for doesn’t exist or has moved.</p>
        <Link href="/properties" className="btn btn-olive mt-10">Explore properties</Link>
      </div>
    </section>
  );
}
