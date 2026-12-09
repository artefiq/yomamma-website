import type { Metadata } from "next";
import { Reveal } from "@/components/motion";
import { site } from "@/site.config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Yo! Mamma handles your data: no accounts, no tracking, and your face never leaves your phone.",
};

const toc = [
  ["summary", "The short version"],
  ["who", "Who we are"],
  ["collect", "What we collect"],
  ["device", "Data stored on your iPhone"],
  ["camera", "Camera and face data"],
  ["motion", "Motion sensors"],
  ["speech", "Microphone and speech recognition"],
  ["ai", "Apple Intelligence"],
  ["notifications", "Notifications and widgets"],
  ["testflight", "TestFlight beta"],
  ["website", "This website"],
  ["sharing", "Sharing, selling and tracking"],
  ["children", "Children"],
  ["rights", "Your choices"],
  ["changes", "Changes to this policy"],
  ["contact", "Contact"],
] as const;

export default function PrivacyPage() {
  const mail = (
    <a href={`mailto:${site.email}`}>{site.email}</a>
  );
  return (
    <div className="page-glow">
      <article className="mx-auto max-w-3xl px-4 pt-14 pb-24 sm:px-6 md:pt-20">
        <Reveal>
          <p className="font-display text-sm font-black tracking-widest text-good uppercase">Privacy Policy</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Your buddy watches you. Nobody else does.</h1>
          <p className="mt-4 text-ink-soft">Effective {site.privacyEffectiveDate}</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 rounded-[1.75rem] bg-mint p-6 sm:p-8" id="summary">
          <h2 className="font-display text-xl font-black">The short version</h2>
          <ul className="mt-4 space-y-2.5">
            {[
              "Yo! Mamma has no accounts. You never sign up or log in.",
              "Everything you put in the app (plans, tasks, progress, gold, your room) is stored on your iPhone, not on our servers. We don't run any servers for the app.",
              "The front camera follows your eyes during focus sessions. Face data is processed in memory, on your phone, and is never recorded, saved or sent.",
              "No ads, no analytics, no tracking. We don't sell or share your data, because we never receive it.",
            ].map((t) => (
              <li key={t} className="flex gap-3 text-ink">
                <span aria-hidden className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-good" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <nav aria-label="On this page" className="mt-10 rounded-3xl border border-card-border bg-surface p-6">
          <p className="font-display font-black">On this page</p>
          <ol className="mt-3 grid gap-x-6 gap-y-1.5 text-sm sm:grid-cols-2">
            {toc.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="text-ink-soft hover:text-ink hover:underline">
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="prose-legal mt-6">
          <h2 id="who">Who we are</h2>
          <p>
            Yo! Mamma (“the app”) is a study companion for iPhone and iPad, published on the App Store by{" "}
            <strong>{site.publisher}</strong> and built by the Yo! Mamma team (“we”, “us”). This policy covers the app and this
            website. If you have any question about it, email {mail}.
          </p>

          <h2 id="collect">What we collect</h2>
          <p>
            <strong>Nothing that reaches us.</strong> The app has no accounts, no sign-in, no analytics or advertising SDKs, and
            no servers of ours that it talks to. The app&apos;s features run on your device. The only information we ever
            receive is what you choose to send us, for example by emailing us or by sending TestFlight feedback (see below).
          </p>

          <h2 id="device">Data stored on your iPhone</h2>
          <p>To work, the app keeps the following on your device only:</p>
          <ul>
            <li>your name or nickname, if you enter one, and the study buddy you chose;</li>
            <li>your study plans, tasks, check-ins and focus sessions (times, lengths and results);</li>
            <li>your streaks, achievements, titles, gold, and the rooms, pets and decor you own or have arranged;</li>
            <li>your settings, such as appearance, voice, and whether pick-up detection is on.</li>
          </ul>
          <p>
            This data is shared between the app and its Home Screen and Lock Screen widgets through a storage area on your
            device that only Yo! Mamma can read. It is included in your iPhone&apos;s own backups, which Apple handles under
            your backup settings. We cannot see it. Deleting the app deletes it.
          </p>

          <h2 id="camera">Camera and face data</h2>
          <p>
            The app uses the front camera, including the TrueDepth camera and Apple&apos;s ARKit face tracking on iPhones with
            Face ID, <strong>only while a focus session is running</strong>. It uses this to:
          </p>
          <ul>
            <li>work out where your eyes are looking, so your buddy can follow your gaze;</li>
            <li>notice when you are looking at your phone instead of your work, and show a warning;</li>
            <li>show how much of the session your eyes were on your work.</li>
          </ul>
          <p>
            Face and camera data is processed in real time, in memory, on your device. <strong>No images, video, face
            geometry or face measurements are recorded, saved, or sent off your device</strong>, and they are not shared with
            us or anyone else. The only thing kept with your session is a count of how many times your buddy reminded
            you. The percentage of time your eyes were on your work is shown during the session and is not saved. Face data is never used for advertising, to identify you, or for any purpose other than the focus
            features above. The camera stops when the session ends. You can refuse or withdraw camera access at any time in
            your iPhone&apos;s Settings; the rest of the app keeps working.
          </p>

          <h2 id="motion">Motion sensors</h2>
          <p>
            If pick-up detection is on, the app reads your iPhone&apos;s motion sensors during a session to notice when the
            phone is lifted or tilted. The readings are used on the spot and are not stored or sent. You can turn this off in
            the app&apos;s Settings.
          </p>

          <h2 id="speech">Microphone and speech recognition</h2>
          <p>
            You can say what you want to work on instead of typing it. The microphone is used only while the microphone button
            is on, and audio is not saved. Your words are turned into text using Apple&apos;s speech recognition. When your
            iPhone supports it, this happens entirely on your device. On devices that don&apos;t, the audio is sent to Apple to
            be transcribed, and Apple handles it under{" "}
            <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer">
              Apple&apos;s Privacy Policy
            </a>
            ; it is never sent to us. If you prefer, just type instead.
          </p>

          <h2 id="ai">Apple Intelligence</h2>
          <p>
            On devices with Apple Intelligence, the app uses Apple&apos;s on-device language model to write your buddy&apos;s
            short live comments during a session and to break tasks into smaller steps. This runs on your device; what you type
            is not sent to us.
          </p>

          <h2 id="notifications">Notifications and widgets</h2>
          <p>
            Check-in reminders and break alerts are scheduled on your device as local notifications. We do not run a push
            notification server and do not receive any device identifier. You can turn notifications off in your iPhone&apos;s
            Settings. Widgets read the same on-device data as the app.
          </p>

          <h2 id="testflight">TestFlight beta</h2>
          <p>
            If you test the app through Apple&apos;s TestFlight, Apple may share with us the information TestFlight collects,
            such as crash reports, the device model and iOS version, and any feedback or screenshots you choose to send, along
            with the name and email address you used for TestFlight. We use this only to fix problems and improve the app. See{" "}
            <a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer">
              Apple&apos;s Privacy Policy
            </a>{" "}
            and TestFlight&apos;s terms for how Apple handles it. App Store users may also choose, in their iPhone&apos;s
            settings, to share crash and usage data with app developers through Apple; that data is anonymous and comes to us
            only through Apple.
          </p>

          <h2 id="website">This website</h2>
          <p>
            This website does not use cookies, analytics, advertising or tracking scripts, and has no forms. Fonts are served
            from this site, not from third parties. If you pick Light or Dark appearance, that choice is saved in your own
            browser&apos;s storage and is never sent to us. Like any website, the hosting provider that serves these pages may
            briefly process technical information such as your IP address to deliver them and keep them secure.
          </p>
          <p>
            If you email us, we receive your email address and whatever you write, and use it only to reply and to help you. We
            delete support emails when they are no longer needed.
          </p>

          <h2 id="sharing">Sharing, selling and tracking</h2>
          <p>
            We do not sell, rent or share personal information, and we do not track you across other companies&apos; apps or
            websites. The app contains no third-party advertising or analytics code.
          </p>

          <h2 id="children">Children</h2>
          <p>
            Yo! Mamma is rated 9+ on the App Store in most countries and regions (12+ in Korea and Vietnam, A10 in Brazil).
            The app does not collect personal information from anyone, including children. If you believe a child has sent us personal information, for example by email, contact us and
            we will delete it.
          </p>

          <h2 id="rights">Your choices</h2>
          <ul>
            <li>You can deny or withdraw camera, microphone, speech recognition and notification permissions in Settings at any time.</li>
            <li>You can switch off pick-up detection and other features in the app&apos;s Settings.</li>
            <li>Deleting the app permanently deletes all of its data from your device.</li>
            <li>To ask about, or have us delete, anything you have sent us by email or TestFlight, email {mail}.</li>
          </ul>

          <h2 id="changes">Changes to this policy</h2>
          <p>
            If the app starts handling data differently, for example by adding a new feature that stores data outside your
            device, we will update this policy before that version is released and change the effective date above.
          </p>

          <h2 id="contact">Contact</h2>
          <p>
            {site.publisher}, for the Yo! Mamma team
            <br />
            Email: {mail}
          </p>
        </div>
      </article>
    </div>
  );
}
