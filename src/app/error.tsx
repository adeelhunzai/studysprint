"use client";

export default function ErrorPage() {
  return (
    <main className="page">
      <h1>This page didn&apos;t load</h1>
      <p>StudySprint couldn&apos;t reach its database. Check your connection, then reload.</p>
      <button type="button" className="button button-solid self-start" onClick={() => window.location.reload()}>
        Reload page
      </button>
    </main>
  );
}
