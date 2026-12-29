"use client";

export default function ErrorPage() {
  return (
    <main>
      <h1>This page didn&apos;t load</h1>
      <p>StudySprint couldn&apos;t reach its database. Check your connection, then reload.</p>
      <button type="button" onClick={() => window.location.reload()}>
        Reload page
      </button>
    </main>
  );
}
