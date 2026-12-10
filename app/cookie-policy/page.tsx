import type { Metadata } from "next";
import { SiteShell } from "@/components/site-app";
import { CookieSettingsLink } from "@/components/cookie-consent";

const PATH = "/cookie-policy";
const UPDATED = "10 December 2026";

export const metadata: Metadata = {
  title: "Cookie Policy | Marifah Tax Advisory",
  description:
    "Which cookies marifahtax.com uses, why, how long they last and how to change your choice. We never sell your data; analytics only help us improve the website.",
  alternates: { canonical: PATH },
};

const sections = [
  ["what-are-cookies", "What cookies are"],
  ["our-promise", "Our promise: we never sell your data"],
  ["types", "The types of cookies we use"],
  ["essential", "Essential storage (always on)"],
  ["statistics", "Basic visitor statistics (no cookies)"],
  ["analytics", "Optional analytics cookies"],
  ["collected", "What analytics collect, and what they don't"],
  ["why", "How this improves your experience"],
  ["sharing", "Who can see the data"],
  ["retention", "How long the data is kept"],
  ["choices", "Your choices"],
  ["other-sites", "Links to other websites"],
  ["children", "Children"],
  ["changes", "Changes to this policy"],
  ["contact", "Contact us"],
] as const;

function H({ id, n, children }: { id: string; n: number; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-28 text-xl md:text-2xl font-bold text-foreground mt-12 mb-4">
      {n}. {children}
    </h2>
  );
}
function P({ children }: { children: React.ReactNode }) {
  return <p className="text-muted-foreground leading-7 mb-4">{children}</p>;
}
function UL({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="list-disc pl-6 space-y-2 text-muted-foreground leading-7 mb-4">
      {items.map((it, i) => (
        <li key={i}>{it}</li>
      ))}
    </ul>
  );
}
function Table({ head, rows }: { head: string[]; rows: React.ReactNode[][] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-primary/15 mb-6">
      <table className="w-full text-sm text-left">
        <thead className="bg-primary/5 text-foreground">
          <tr>
            {head.map((h) => (
              <th key={h} className="px-4 py-3 font-semibold whitespace-nowrap">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-primary/10 align-top">
              {r.map((c, j) => (
                <td key={j} className={`px-4 py-3 text-muted-foreground ${j === 0 ? "font-mono text-xs text-foreground whitespace-nowrap" : ""}`}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
const A = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2 hover:text-gold">
    {children}
  </a>
);

export default function CookiePolicyPage() {
  return (
    <SiteShell>
      <article className="max-w-3xl mx-auto px-6 py-16 md:py-20">
        <p className="text-xs font-bold tracking-widest uppercase text-gold mb-3">Legal</p>
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Cookie Policy</h1>
        <p className="text-sm text-muted-foreground mb-8">Last updated: {UPDATED}</p>

        <P>
          This Cookie Policy explains how Marifah Tax Advisory (&ldquo;Marifah&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;)
          uses cookies and similar technologies on www.marifahtax.com, what information they collect, why we use them and
          the choices you have. It applies to every page of this website.
        </P>

        <div className="rounded-2xl border border-gold/30 bg-gold/5 p-5 mb-8">
          <p className="font-semibold text-foreground mb-2">In short</p>
          <UL
            items={[
              "We never sell, rent or trade your data.",
              "Optional analytics cookies are only switched on if you click “Accept”. If you decline, they stay off.",
              "We use analytics only to understand how the website is used, so we can improve it and serve you better.",
              "Analytics tools do not record what you type into our forms.",
              "You can change your choice at any time with “Cookie settings” at the bottom of every page.",
            ]}
          />
        </div>

        <nav aria-label="On this page" className="rounded-2xl border border-primary/15 p-5 mb-4">
          <p className="font-semibold text-foreground mb-3">On this page</p>
          <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm list-decimal pl-5">
            {sections.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="text-primary hover:text-gold">{label}</a>
              </li>
            ))}
          </ol>
        </nav>

        <H id="what-are-cookies" n={1}>What cookies are</H>
        <P>
          Cookies are small text files that a website saves in your browser when you visit it. They let the website
          recognise your browser on later page views or visits. Websites can also save information in your browser using
          similar technologies called local storage and session storage. In this policy, &ldquo;cookies&rdquo; covers all
          of these.
        </P>
        <P>
          <strong className="text-foreground">First-party cookies</strong>{" "}are set by the website you are visiting (here,
          marifahtax.com).{" "}
          <strong className="text-foreground">Third-party cookies</strong> are set by another
          company&apos;s domain. Cookies can last only until you close your browser (session cookies) or stay for a set
          period (persistent cookies). Your browser may delete cookies earlier than the period shown in this policy.
        </P>

        <H id="our-promise" n={2}>Our promise: we never sell your data</H>
        <P>We want to be clear about how we treat the information our website collects:</P>
        <UL
          items={[
            <><strong className="text-foreground">We do not sell, rent or trade</strong> any information collected through cookies, to anyone.</>,
            <><strong className="text-foreground">We do not use it for advertising.</strong> We do not run advertising or remarketing cookies on this website.</>,
            <><strong className="text-foreground">We do not build profiles</strong> of individual visitors, and we do not try to identify you from analytics data.</>,
            <><strong className="text-foreground">We do not combine</strong> analytics data with the details you send us in an enquiry or order form.</>,
            <>We use analytics <strong className="text-foreground">only to improve our website and services</strong>, so that it is easier and quicker for you to find what you need.</>,
          ]}
        />

        <H id="types" n={3}>The types of cookies we use</H>
        <Table
          head={["Type", "What it does", "Needs your consent?"]}
          rows={[
            ["Essential", "Makes the website work, for example keeping your cart and remembering your cookie choice.", "No. Always on."],
            ["Basic statistics", "Counts page visits without cookies and without identifying you.", "No. Sets no cookies."],
            ["Optional analytics", "Shows us how visitors use the website so we can improve it.", "Yes. Only if you click “Accept”."],
          ]}
        />
        <P>We do not use advertising, remarketing or social media tracking cookies.</P>

        <H id="essential" n={4}>Essential storage (always on)</H>
        <P>
          This information is saved in your own browser so the website works properly. It stays on your device, is not
          sent to any analytics provider and is not used to track you. Because the website needs it, it cannot be switched
          off from the cookie banner, but you can delete it at any time in your browser settings.
        </P>
        <Table
          head={["Name", "Purpose", "Type", "How long"]}
          rows={[
            ["marifah-cookie-consent-v1", "Remembers whether you accepted or declined optional analytics cookies, so we don't ask on every page.", "Local storage (first-party)", "Until you change your choice or clear your browser data"],
            ["marifah_cart_v1", "Keeps the services you add to your cart, so they are not lost if you reload the page.", "Local storage (first-party)", "Until you empty the cart or clear your browser data"],
            ["marifah_popup_enquiry_sent", "Remembers that you have already sent us an enquiry, so you are not shown the consultation pop-up again.", "Local storage (first-party)", "Until you clear your browser data"],
            ["marifah_popup_welcome, marifah_popup_exit", "Make sure the consultation pop-up is not shown more than once each per visit.", "Session storage (first-party)", "Until you close the browser tab"],
          ]}
        />

        <H id="statistics" n={5}>Basic visitor statistics (no cookies)</H>
        <P>
          Our website is hosted by Vercel. We use Vercel Web Analytics to count page views and see which pages are
          visited most. It does not use cookies and does not identify individual visitors. Instead, it uses an anonymous
          value created from the incoming request, which cannot be used to follow you across other websites. Because it
          sets no cookies, it runs whether or not you accept optional cookies.
        </P>

        <H id="analytics" n={6}>Optional analytics cookies (only if you accept)</H>
        <P>
          If you click &ldquo;Accept&rdquo; on the cookie banner, we switch on the two analytics tools below. Until you do,
          they are not loaded and set no cookies. If you click &ldquo;Decline&rdquo;, they stay off.
        </P>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">Google Analytics (Google)</h3>
        <P>
          Google Analytics shows us how many people visit the website, how they found us (for example Google search, a
          social media link or a direct visit), which pages they read and how long they stay. It also shows which pages
          lead people to contact us, so we know which information is most useful.
        </P>
        <Table
          head={["Name", "Purpose", "How long"]}
          rows={[
            ["_ga", "Distinguishes one visitor from another, using a random ID.", "2 years"],
            ["_ga_Q54HLQ92QY", "Keeps track of the current visit (session).", "2 years"],
          ]}
        />
        <P>
          Learn more in <A href="https://policies.google.com/technologies/partner-sites">How Google uses information from sites that use its services</A>{" "}
          and the <A href="https://policies.google.com/privacy">Google Privacy Policy</A>. You can also block Google Analytics on
          all websites with the <A href="https://tools.google.com/dlpage/gaoptout">Google Analytics Opt-out Browser Add-on</A>.
        </P>

        <h3 className="text-lg font-semibold text-foreground mt-8 mb-3">Microsoft Clarity (Microsoft)</h3>
        <P>
          Microsoft Clarity shows us how pages are used: where visitors click, how far they scroll and where they get
          stuck. It does this with heat maps and with replays of page activity, such as mouse movements, clicks and
          scrolling. We have set it to hide what you type into forms.
        </P>
        <Table
          head={["Name", "Purpose", "Type", "How long"]}
          rows={[
            ["_clck", "Remembers a random Clarity user ID for this website, so repeat visits are recognised.", "First-party", "1 year"],
            ["_clsk", "Links the pages you view in one visit into a single session.", "First-party", "1 day"],
            ["CLID", "Set by Microsoft on its own domain. Records when Clarity first saw this browser on any website that uses Clarity.", "Third-party (Microsoft)", "Set and controlled by Microsoft"],
            ["MUID and related Microsoft cookies", "Set by Microsoft on its own domains to recognise browsers visiting Microsoft sites. Microsoft says it uses MUID for advertising, site analytics and other operational purposes. We do not use it for advertising.", "Third-party (Microsoft)", "Set and controlled by Microsoft"],
          ]}
        />
        <P>
          By accepting optional cookies, you agree that we and Microsoft can collect and use this data as described here.
          Learn more in the <A href="https://learn.microsoft.com/clarity/cookie-list">Clarity cookie list</A> and the{" "}
          <A href="https://www.microsoft.com/privacy/privacystatement">Microsoft Privacy Statement</A>.
        </P>

        <H id="collected" n={7}>What analytics collect, and what they don&apos;t</H>
        <p className="font-semibold text-foreground mb-2">They can collect:</p>
        <UL
          items={[
            "The pages you visit, how long you stay and the links and buttons you click",
            "How far you scroll, and mouse or touch movements on our pages",
            "The website or search that brought you to us",
            "Your device type, operating system, browser and screen size",
            "Your approximate location (country or city), worked out from your internet (IP) address",
            "A random ID stored in the cookies above, which tells visits apart without revealing who you are",
          ]}
        />
        <p className="font-semibold text-foreground mb-2">They do not collect:</p>
        <UL
          items={[
            "What you type into our enquiry, consultation or checkout forms",
            "Your name, email address, phone number or payment details",
            "Any information from other websites you visit, for our use",
          ]}
        />
        <P>
          When you choose to send us an enquiry or place an order, you give us your details directly through the form.
          We use those details only to respond to you and provide the service you asked for. They are not passed to the
          analytics tools.
        </P>

        <H id="why" n={8}>How this improves your experience</H>
        <P>We look at analytics in summary form to make the website better for you. For example, it helps us to:</P>
        <UL
          items={[
            "Find pages or steps that are confusing, slow or broken, and fix them",
            "See which tax guides and services people find most useful, and write more of what helps",
            "Make the website easier to use on phones as well as computers",
            "Make our enquiry and booking forms quicker and simpler to complete",
            "Understand which topics people search for, so our answers match their questions",
          ]}
        />

        <H id="sharing" n={9}>Who can see the data</H>
        <UL
          items={[
            "Only the Marifah team members who manage our website can view the analytics reports.",
            "Google and Microsoft process the data on our behalf to produce these reports. They also handle it under their own terms and privacy policies, linked above. Microsoft's terms do not allow Clarity to be used to create user profiles.",
            "The analytics providers may store and process data on servers outside the UAE.",
            "We may disclose information if the law requires us to, for example to a court or a government authority.",
            "Apart from this, we do not share, sell, rent or trade analytics data with anyone.",
          ]}
        />

        <H id="retention" n={10}>How long the data is kept</H>
        <UL
          items={[
            "Cookies stay in your browser for the periods shown in the tables above, unless you delete them sooner.",
            "Google Analytics: under our current settings, detailed visit-level data is kept for 2 months. Summary reports (for example, total visits per month) are kept in aggregate form.",
            "Microsoft Clarity: replays and other visit data are available to us for up to 30 days.",
          ]}
        />

        <H id="choices" n={11}>Your choices</H>
        <UL
          items={[
            <><strong className="text-foreground">Accept or decline:</strong> when you first visit, choose &ldquo;Accept&rdquo; or &ldquo;Decline&rdquo; on the cookie banner. Declining does not affect how the website works.</>,
            <><strong className="text-foreground">Change your mind at any time:</strong> click &ldquo;Cookie settings&rdquo; at the bottom of any page. If you withdraw consent, the analytics tools are switched off and the analytics cookies this website set are removed from your browser. Withdrawing consent does not affect data collected before you withdrew it.</>,
            <><strong className="text-foreground">Browser settings:</strong> you can block or delete cookies in your browser settings. If you block all cookies and browser storage, some features such as the cart may not work.</>,
            <><strong className="text-foreground">Google Analytics opt-out:</strong> you can install the <A href="https://tools.google.com/dlpage/gaoptout">Google Analytics Opt-out Browser Add-on</A>.</>,
          ]}
        />
        <div className="mb-4">
          <CookieSettingsLink className="rounded-full border border-primary/30 px-5 py-2 text-sm font-medium text-primary hover:bg-primary/5 transition-colors" />
        </div>

        <H id="other-sites" n={12}>Links to other websites</H>
        <P>
          Our website links to other services, such as WhatsApp, Google Maps, the Federal Tax Authority and online
          payment pages. When you open them, those websites may set their own cookies under their own policies. This
          Cookie Policy does not cover them, so please read their policies.
        </P>

        <H id="children" n={13}>Children</H>
        <P>
          Our website and services are for businesses and adults. They are not aimed at anyone under 18, and we do not
          knowingly collect information about children.
        </P>

        <H id="changes" n={14}>Changes to this policy</H>
        <P>
          We may update this Cookie Policy when we change the cookies we use or when the law changes. The date at the
          top of this page shows when it was last updated. If we make a significant change, such as adding a new type of
          optional cookie, we will ask for your consent again through the cookie banner.
        </P>

        <H id="contact" n={15}>Contact us</H>
        <P>If you have any questions about this Cookie Policy or how we use cookies, please contact us:</P>
        <UL
          items={[
            <>Email: <a href="mailto:info@marifahtax.com" className="text-primary underline underline-offset-2">info@marifahtax.com</a></>,
            <>Phone / WhatsApp: <a href="tel:+971505815245" className="text-primary underline underline-offset-2">+971505815245</a></>,
          ]}
        />
      </article>
    </SiteShell>
  );
}
