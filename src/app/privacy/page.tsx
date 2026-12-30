import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy notice", description: "What Pregnancy Guide Nepal collects, why, how it is protected and how you can export or delete it." };

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="eyebrow">Privacy</p><h1 className="mt-2 font-display text-5xl">Privacy notice</h1>
      <div className="prose-read mt-8">
        <p>Your health information is personal. We collect as little as we can, protect it carefully, and give you control.</p>
        <h2>What we collect</h2>
        <ul><li><strong>Account:</strong> name, email, password (stored only as a salted hash), role (expecting mother, new mother, caregiver), language and optionally province and district.</li>
          <li><strong>Pregnancy profile:</strong> last menstrual period or due date, food preference, whether it is your first pregnancy, and your baby&apos;s birth date after delivery.</li>
          <li><strong>Tools you use:</strong> appointments, reminders, meal plans, vaccination records, bookmarks and community posts.</li>
          <li><strong>Diary:</strong> journal pages and mood check-ins.</li></ul>
        <h2 id="diary">Your diary is private</h2>
        <p>Journal titles and text, and mood notes, are encrypted with AES-256-GCM before they are stored. They are only returned to the signed-in account that wrote them. Administrator screens never show diary content, and the analytics we keep contain no diary data. Diary pages are never cached by the offline service worker.</p>
        <h2>Location</h2>
        <p>The healthcare finder asks your browser for your location only when you press the button. Your coordinates are sent to our server for that single search (and to OpenStreetMap&apos;s Overpass service and OpenRouteService to find facilities and routes), and are not stored in your account. If you decline, you can search by place name instead.</p>
        <h2>What we do not do</h2>
        <p>We do not sell your data, show advertising or share health information with third parties. Service providers (database hosting, email delivery, hosting) process data only to run the service.</p>
        <h2>Your choices</h2>
        <ul><li>Download everything we hold about you from <a href="/account">Account</a>.</li><li>Delete your account and all linked data at any time. Deletion is permanent.</li><li>Turn email reminders on or off.</li></ul>
        <h2>Cookies and storage</h2>
        <p>We use one secure, HTTP-only cookie to keep you signed in and one for your language choice. Your browser also keeps a short list of public articles you recently viewed. No tracking or advertising cookies are used.</p>
        <h2>Contact</h2><p>Questions about privacy? See the <a href="/contact">contact page</a>.</p>
      </div>
    </div>
  );
}
