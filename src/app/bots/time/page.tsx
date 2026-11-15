import type { Metadata } from "next";
import data from "@/content/zones.json";

export const metadata: Metadata = {
  title: "Time Bot: Time Zones",
};

export default function Page() {
  const regions = data.regions;
  const legacy = data.legacy;

  return (
    <>
      <h1 className="title">Time Bot</h1>
      <h2>Setting a Time Zone</h2>
      <p>Confused on configuring a time zone for Time? Here's how:</p>
      <ol>
        <li>
          Open the settings menu: <code>/settings</code>
        </li>
        <li>Click "Add a time zone..."</li>
        <li>
          Choose a time zone below, or enter a custom UTC offset in the form of ±HH:MM (ex. -08:00
          for Pacific Standard Time)
        </li>
        <li>Choose a time format</li>
        <li>Check the box if you want it to be your default time zone</li>
      </ol>
      <h2 id="zones">List of Time Zones</h2>
      <p>
        These time zones are daylight saving time aware (if applicable). If you don't want daylight
        saving time, use a custom UTC offset.
      </p>
      <p>Here is a list of valid time zones to choose from:</p>
      <div className="regions">
        {Object.entries(regions).map(([label, zones]) => (
          <div className="region" key={label}>
            <h3>{label}</h3>
            <ul>
              {zones.map((zone) => (
                <li key={zone}>{zone}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="legacy">
        <h3>Legacy Time Zones</h3>
        <p>
          Time bot will accept these time zones, but if you're setting up a new time zone, we
          recommend picking a zone from the main list, such as <code>America/Los_Angeles</code>,
          because they are more precise, and are actively maintained by IANA.
        </p>
        <p>The following entries may not behave as expected:</p>
        <ul>
          <li>
            Time zones beginning with Etc/ are reversed: The sign is reversed, so Etc/GMT+5 means
            UTC-5, not UTC+5. These time zones are also constant, so they don't change for daylight
            saving. For a constant offset, use "±HH:MM" when configuring a time zone.
          </li>
          <li>
            Short names like EST, MST, or HST: These zones follow older conventions. Some may or may
            not follow daylight savings. For US Eastern time, you'll want to use a city on the US
            East coast; like America/New_York, not EST.
          </li>
        </ul>
        Here are the legacy time zones:
        <div className="region">
          <ul>
            {legacy.map((zone) => (
              <li key={zone}>{zone}</li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
