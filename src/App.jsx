import { Page, Section, Text, Metrics, Pie, Bars, Columns, Table, Rows, BulletList, Callout, LinkCards } from "./components.jsx";

export default function App() {
  return (
    <Page
      width="wide"
      title="Grok Bot on TENANCY MANAGEMENT deals: where things stand"
      summary="Since 28 Oct 2026 the bot has touched 4,363 deals. 1,566 (36%) got real extension work: 79 won, 239 lost (25% conversion of finished deals) and 1,248 still open. Only 6% of deals have all required data."
    >
      <Section heading="Executive summary">
        <Text><strong>Status quo:</strong> the bot reaches most PM deals, but data is the weak spot. Only 265 of 4,363 deals (6%) have every required field, and outside Stephan's deals (43% complete) it is 1 to 3%.</Text>
        <Callout tone="danger" lead="Recommendations">
          <BulletList
            items={[
              { text: <><strong>Clean up data from documents:</strong> let the bot read the documents attached to each deal (such as the lease contract) and fill the missing fields, like floor, project, unit and check-out dates.</> },
              { text: <><strong>Shorter follow-up plan for 60 and 30 day deals:</strong> today these tenants get only 1 or 2 messages before check-out. Add at least 5 follow-ups before the check-out date.</> },
              { text: <><strong>Save chat links to the deal:</strong> when the bot finds or opens a chat, it should save the link in the LL, TN, CB or Multi field. Today it did this on only 10 deals.</> },
              { text: <><strong>Act on deals with no chat yet:</strong> 256 actively worked deals have no customer message and a side with no chat link. Nothing has been done yet on 221 of them.</> },
              { text: <><strong>Speed up asking the owner:</strong> this step takes 17 days (up to 29), much slower than the others. 48 of 272 new deals are not reached yet.</> },
              {
                text: <><strong>Weekly status update on each open deal:</strong> once a week, the bot posts a status on every deal that is not yet Extended, Closed Lost or in a check-out stage, with:</>,
                items: [
                  "Remaining days to check-out date (e.g. 56 days)",
                  "Current stage (e.g. Extension Negotiation)",
                  "Current progress (e.g. Followed up tenant 3rd time)",
                ],
              },
            ]}
          />
        </Callout>
      </Section>

      <Section heading="At a glance">
        <Text>Only about a third of the deals the bot touched get real extension work, and only 6% have every required field filled.</Text>
        <Metrics
          metrics={[
            { value: "4,363", label: "Deals touched", detail: "Since 28 Oct 2026" },
            { value: "36%", label: "Real extension work", detail: "1,566 deals" },
            { value: "6%", label: "Full required data", detail: "265 of 4,363 deals" },
            { value: "13 days", label: "Average time connected", detail: "Median 4 days" },
          ]}
        />
      </Section>

      <Section heading="Where the 4,363 deals were when the bot first touched them">
        <Text>All 4,363 deals the bot touched, grouped by the stage each deal was in the first time the bot touched it. The rows add up to 4,363, and real work adds up to the 1,566 in "At a glance".</Text>
        <Table
          columns={["Stage at first touch", "Deals", "Share", "Real work"]}
          rows={[
            ["Staying Tenant", "2,739", "63%", "194 (7%)"],
            ["90 days", "89", "2%", "80 (90%)"],
            ["60 days", "24", "1%", "11 (46%)"],
            ["30 days", "114", "3%", "44 (39%)"],
            ["Extension Negotiation", "893", "20%", "887 (99%)"],
            ["Renewal paperwork and commission", "400", "9%", "350 (88%)"],
            ["Check-out or closed", "103", "2%", "Not counted"],
            ["Unknown", "1", "0%", "0"],
            ["Total", "4,363", "100%", "1,566 (36%)"],
          ]}
        />
        <Text><strong><u>Stage at first touch</u></strong>: the deal's stage in Bitrix stage history at the moment of the bot's first touch. Share: of the 4,363 deals. Real work: deals with real extension work (the 1,566), with the % of that row in brackets. Renewal paperwork and commission: Extension Confirmed, Sent Renewal Contract, Sent Invoice, Commission Pending and Extended. Check-out or closed: deals already in a check-out or closed stage at first touch. They count as touched, but are never counted as real extension work. Unknown: 1 deal with no stage history.</Text>
        <Text>All 100 deals sitting in the 90, 60 and 30 day stages today (16 Dec) have no PM as Responsible - Extension, and 92 of them are Khathathip (Bitec). The bot skips them by design.</Text>
        <Callout tone="danger" lead="Late deals need a shorter follow-up plan">
          On deals that come in at 60 or 30 days, the bot keeps the same gap of about 12 to 17 days between messages, so the tenant only gets 1 or 2 messages before check-out. <strong>The instruction should add a shorter timeline for these deals, with at least 5 follow-ups before the check-out date.</strong>
        </Callout>
      </Section>

      <Section heading="Follow-up rules">
        <Table
          columns={["Step", "When", "How many times"]}
          rows={[
            ["Take in new deals", "7 runs a day: 08:00, 10:00, 12:00, 14:00, 16:00, 18:00, 20:00", "Up to 10 deals per run, so up to 70 a day"],
            ["Message the tenant", "From 90 to 6 days before the lease ends", "Up to 8 messages, about 12 days apart"],
            ["Ask the owner to call", "40 days before the lease ends, if no reply", "Once"],
            ["Remind to sign the contract", "After the contract is sent", "Up to 4 times for each side"],
            ["Remind to pay", "After the invoice is sent", "Up to 5 times, then the owner is told"],
            ["Win back lost deals", "Every Monday and Thursday, 10:00", "Up to 40 deals each time"],
          ]}
        />
        <BulletList
          items={[
            "\"About 12 days apart\" is what actually happens. The instruction doesn't set a gap.",
            "If payment is still missing and under 20,000 THB, the deal can be closed as lost.",
            "\"Win back\" means the bot checks Closed Lost deals again to see if any tenant wants to stay.",
          ]}
        />
      </Section>

      <Section heading="How the bot finds a chat and reaches out">
        <Text>The bot tries these steps in order and stops at the first one that works.</Text>
        <Table
          columns={["Step", "What the bot does", "Days to first message"]}
          rows={[
            ["1. Existing chat", "Uses the chat link already on the deal. WhatsApp 0980 (Zaapi) is used directly; chats on other numbers get a note to move to 0980.", "1 day (140 deals)"],
            ["2. LINE or new WhatsApp", "If the phone number is on LINE, adds it on LINE 6066. If not, starts a new WhatsApp 0980 chat (up to 12 new chats a day).", "3 days (73 deals)"],
            ["3. Email", "Sends an email from pm@, only if the deal has an email. With no email, it goes straight to step 4.", "1 day (10 deals)"],
            ["4. Ask the owner", "Asks the deal owner in the deal chat for the contact.", "17 days (45 deals)"],
          ]}
        />
        <Text>Days to first message: median days from when the bot took in the deal to its first message, based on 272 PM deals the bot took in itself.</Text>
        <Callout tone="danger" lead="Where it gets stuck">
          <BulletList
            items={[
              "Asking the owner is much slower than the other steps: 17 days, and up to 29.",
              "48 of the 272 deals have not been reached yet, and on 28 of them the owner was never asked.",
              "The bot rarely saves the chat link it finds or opens back into the deal fields.",
            ]}
          />
        </Callout>
      </Section>

      <Section heading="What the bot does on these deals">
        <>
          <Section heading="Real work vs contact clean-up">
            <Pie
              parts={[
                { label: "Real extension work", value: 1566, display: "1,566 deals" },
                { label: "Contact clean-up only", value: 2694, display: "2,694 deals" },
                { label: "Check-out or closed", value: 103, display: "103 deals" },
              ]}
              total="4,363"
              label="deals"
            />
            <Text>Real work means tenant or landlord messages, owner questions and follow-ups. Clean-up deals are mostly STAYING TENANT deals with no Responsible - Extension. Check-out or closed deals were already in a check-out or closed stage when the bot first touched them. They count as touched, but not as real extension work.</Text>
            <Section heading="How the bot reached the 927 deals it messaged (since 28 Oct)">
              <Pie
                parts={[
                  { label: "Link found and used", value: 617, display: "617 deals (66.6%)" },
                  { label: "Bot added LINE/WhatsApp itself", value: 193, display: "193 deals (20.8%)" },
                  { label: "Mixed (tenant and landlord reached different ways)", value: 99, display: "99 deals (10.7%)" },
                  { label: "No link, e-mail only", value: 18, display: "18 deals (1.9%)" },
                ]}
                total="927"
                label="deals"
              />
              <Callout tone="danger" lead="Not part of any slice above">
                <BulletList
                  items={[
                    "256 other actively worked deals are separate from the 927: the bot has not sent any customer message on them yet, and at least one side (tenant or landlord) has no chat link. The owner has been asked on 35; nothing has been done yet on 221.",
                  ]}
                />
              </Callout>
              <Callout tone="danger" lead="Bot should save chat links to the deal fields">
                When the bot finds or opens a chat, it should save the link back into the matching field (LL, TN, CB or Multi link). Today it did this on only 10 deals.
              </Callout>
              <Text>Download</Text>
              <LinkCards
                links={[
                  { title: "Bot follow-ups by chat link source (xlsx)", site: "Google Sheets", href: "https://docs.google.com/spreadsheets/d/10ZpJ6QD15rrbh-8zMfrYcMk_16Aa97LBGP7rpo2X-0M/edit" },
                  { title: "Deals missing chat links, split by check-out date (xlsx)", site: "Google Sheets", href: "https://docs.google.com/spreadsheets/d/1GdXjWuEcqr9sdhHKGyWfgnmozPV1yhJlzeeg0yUc1Yo/edit" },
                ]}
              />
            </Section>
          </Section>
        </>
      </Section>

      <Section heading="How often the bot updates a deal">
        <Rows
          rows={[
            { title: "Updates per actively worked deal", detail: "Lines in the bot's pinned log plus bot-created activities", meta: "About 4" },
            { title: "How often", detail: "Not a daily touch per deal", meta: "About 1 every 5 days" },
            { title: "Across all deals", detail: "Deals touched per day. About 50 of them get a customer message", meta: "About 105–120 a day" },
            { title: "Days connected, actively worked deals", detail: "All deals: 13 on average, median 4", meta: "23 days" },
          ]}
        />
        <Text>Note: the daily figures leave out 10 Dec, when a one-day field clean-up touched 3,539 deals.</Text>
      </Section>

      <Section heading="Data completeness">
        <>
          <Section heading="Most common missing fields">
            <Bars
              bars={[
                { label: "Contact salutation", value: 68.3, display: "68%", meta: "2,978 deals" },
                { label: "Floor", value: 68.0, display: "68%", meta: "2,968 deals" },
                { label: "Observers", value: 59.0, display: "59%", meta: "2,574 deals" },
                { label: "Project name", value: 57.8, display: "58%", meta: "2,521 deals" },
                { label: "Unit number", value: 56.6, display: "57%", meta: "2,469 deals" },
                { label: "Extension fee collection", value: 50.7, display: "51%", meta: "2,210 deals" },
                { label: "LL chat link", value: 50.0, display: "50%", meta: "2,182 deals" },
                { label: "TN chat link", value: 49.6, display: "50%", meta: "2,164 deals" },
                { label: "Responsible - Extension", value: 48.3, display: "48%", meta: "2,109 deals" },
                { label: "Follow-up Status", value: 47.7, display: "48%", meta: "2,081 deals" },
              ]}
              emphasis={0}
            />
            <Text>Share of the 4,363 touched deals missing each field.</Text>
          </Section>
          <Section heading="Deals with all fields complete, by PM (Responsible - Extension)">
            <Table
              columns={["PM", "Deals", "All fields filled", "Complete", "Avg missing"]}
              rows={[
                ["Stephan", "536", "230", { text: "42.9%", tone: "success" }, "1.0"],
                ["Dream", "298", "9", "3.0%", "3.3"],
                ["Snap", "279", "8", "2.9%", "3.9"],
                ["Bam", "184", "4", "2.2%", "3.7"],
                ["Pankaew", "233", "5", "2.1%", "3.7"],
                ["Nut", "277", "5", "1.8%", "3.8"],
                ["James", "290", "4", "1.4%", "4.2"],
              ]}
              emphasis={0}
            />
            <Text>Among the 1,566 actively worked deals, 183 (12%) are complete. They miss about 3 fields each, against about 8 for clean-up-only deals.</Text>
          </Section>
          <Section heading="Why Stephan's deals are the most complete">
            <Text>Stephan cleaned up and filled in his deal fields by hand before the bot started on 28 Oct 2026. Almost all of his own comments on these deals date from before the bot, mostly July to October. The bot's 10 Dec clean-up touched far fewer of his deals than other PMs' deals, so it does not explain the gap.</Text>
            <Bars
              bars={[
                { label: "Before the bot started (before 28 Oct)", value: 368, display: "368", meta: "96%" },
                { label: "After the bot started", value: 17, display: "17", meta: "4%" },
              ]}
              emphasis={0}
            />
            <Text>Stephan's own comments on his 536 deals (385 in total).</Text>
            <Table
              columns={["Check", "Stephan", "Other PMs"]}
              rows={[
                ["Own comments pre-bot", "96%", "63%"],
                ["Touched by bot clean-up", "37%", "74%"],
                ["PM is an observer", "95%", "67%"],
                ["Complete deals", "42.9%", "1.4–3.0%"],
              ]}
              emphasis={1}
            />
            <Callout tone="danger" lead="Key gaps">
              <BulletList
                items={[
                  "Stephan's deals are the best filled (43% complete). Other PMs are at 1–3%.",
                  { text: <strong>Data completeness is the main gap, not bot coverage.</strong> },
                ]}
              />
            </Callout>
          </Section>
        </>
      </Section>

      <Section heading="Where the deals are">
        <>
          <Section heading="First connected, by month">
            <Columns
              points={[
                { label: "Oct", value: 265, display: "265" },
                { label: "Nov", value: 1294, display: "1,294" },
                { label: "Dec", value: 2804, display: "2,804" },
              ]}
              emphasis={2}
            />
            <Text>Most deals joined in December, so the median time connected is only 4 days.</Text>
          </Section>
        </>
      </Section>

      <Section heading="Current stage of the 1,566 deals with real extension work">
        <Bars
          bars={[
            { label: "EXTENSION NEGOTIATION", value: 838, display: "838" },
            { label: "SENT RENEWAL CONTRACT", value: 126, display: "126" },
            { label: "COMMISSION PENDING", value: 166, display: "166" },
            { label: "EXTENDED (COMMISSION RECEIVED)", value: 79, display: "79" },
            { label: "CLOSED LOST (incl. check-out and early termination)", value: 239, display: "239" },
            { label: "Other stages", value: 118, display: "118" },
          ]}
          emphasis={0}
        />
        <BulletList
          items={[
            "This shows the stage today, not the stage when the bot first touched the deal.",
            "Closed lost (239): Closed lost 94, check-out stages 124, early termination stages 21.",
            "Check-out stages (124): Check out planned 79, Check out scheduled 30, Awaiting deposit refund 8, Check out done 3, Repairing after check-out 2, Looking for new unit 2.",
            "Early termination stages (21): Early termination check-out done 17, Early termination 4.",
            "Other stages (118): Sent invoice 41, Staying Tenant 36, 30 Days to Notice 25, Extension confirmed 16.",
          ]}
        />
        <Callout tone="success" lead="Where these 1,566 deals stand today">
          <BulletList
            items={[
              "Won: 79 deals (5%) are EXTENDED (COMMISSION RECEIVED).",
              "Lost: 239 deals (15%), which are 94 CLOSED LOST, 124 in check-out stages and 21 in early termination stages.",
              "Still open: 1,248 deals (80%), which are Extension Negotiation, Sent Renewal Contract, Commission Pending and the other stages.",
              "Win rate of finished deals: 79 won out of 318 finished (79 won + 239 lost), conversion rate = 25%.",
            ]}
          />
        </Callout>
      </Section>

      <Section heading="Questions and open deals the bot hasn't reached">
        <>
          <Section heading="Bot questions to the team">
            <Rows
              rows={[
                { title: "Questions and requests to the team", detail: "Real asks only, bot log lines excluded", meta: "927" },
                { title: "Deals that got at least one", detail: "Most got just one, 128 got two or more", meta: "767" },
                { title: "Average per deal with a question", meta: "1.21" },
              ]}
            />
          </Section>
          <Section heading="Bot questions by person (Responsible - Extension)">
            <Table
              columns={["Person", "Connected", "Active", "Active with Qs", "Avg Qs"]}
              rows={[
                ["Stephan", "536", "390", "145", "1.43"],
                ["Dream", "298", "209", "75", "1.15"],
                ["Snap", "279", "213", "79", "1.14"],
                ["James", "290", "182", "51", "1.31"],
                ["Pankaew", "233", "190", "64", "1.22"],
                ["Nut", "277", "188", "66", "1.14"],
                ["Bam", "184", "127", "47", "1.19"],
                ["Gus", "2", "0", "0", "n/a"],
                ["Khathathip (Bitec)", "124", "36", "33", "1.76"],
                ["15 other people", "31", "13", "6", "1.50"],
                ["No Responsible - Extension", "2,109", "18", "14", "1.00"],
                ["Total", "4,363", "1,566", "580", "1.28"],
              ]}
              emphasis={0}
            />
            <Text>Connected: deals the bot has touched. Active: actively worked deals. Active with Qs: actively worked deals with at least one bot question. Avg Qs: average questions per actively worked deal with bot questions.</Text>
          </Section>
          <Section heading="Most asked questions (927 in total)">
            <Bars
              bars={[
                { label: "Please add Grok Bot to the deal chat", value: 225, display: "225", meta: "24%" },
                { label: "Please call the tenant, landlord or co-broker (no reply)", value: 180, display: "180", meta: "19%" },
                { label: "Please review or approve the LEA or invoice", value: 111, display: "111", meta: "12%" },
                { label: "Missing contact or chat link", value: 92, display: "92", meta: "10%" },
                { label: "Is the tenant renewing or moving out?", value: 84, display: "84", meta: "9%" },
                { label: "Missing or conflicting deal data", value: 69, display: "69", meta: "7%" },
                { label: "Who still needs to sign the LEA?", value: 52, display: "52", meta: "6%" },
                { label: "What should I tell the customer?", value: 39, display: "39", meta: "4%" },
                { label: "Extension terms, rent or length", value: 27, display: "27", meta: "3%" },
                { label: "Payment, commission or fee", value: 24, display: "24", meta: "3%" },
                { label: "Other", value: 24, display: "24", meta: "3%" },
              ]}
              emphasis={0}
            />
            <Text>What the bot asks each PM most: for Stephan, it asks him to approve an LEA or invoice (54 times), because he approves every document on his deals before it is sent. For all other PMs, it asks them to call the tenant when the tenant hasn't replied to the bot's messages.</Text>
          </Section>
          <Section heading="2,801 open deals with no bot activity, and why">
            <Bars
              bars={[
                { label: "Responsible - Extension is empty", value: 2154, display: "2,154", meta: "Skipped by design" },
                { label: "PM deal, no bot activity yet", value: 451, display: "451", meta: "137 are Stephan's" },
                { label: "Responsible - Extension not on PM team", value: 196, display: "196", meta: "Skipped by design" },
              ]}
              emphasis={1}
            />
          </Section>
        </>
      </Section>

      <Section heading="What stands out">
        <BulletList
          items={[
            "The bot covers most PM team deals, but 451 open PM deals have no bot activity yet, 137 of them Stephan's.",
            "2,154 open deals have no Responsible - Extension, so the bot skips them by design.",
          ]}
        />
        <Callout tone="info" lead="One caveat">
          Bitrix only shows the bot's comments and activities, not every message it sends on WhatsApp or LINE, so the real touch rate may be higher than the update counts show.
        </Callout>
      </Section>
    </Page>
  );
}
