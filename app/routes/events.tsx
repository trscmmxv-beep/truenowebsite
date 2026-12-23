import { useState } from "react";
import { Link } from "react-router";
import type { Route } from "./+types/events";
import { Reveal } from "../components/Reveal";
import { Picture } from "../components/Picture";
import { Button } from "../components/Button";
import { AlbumGrid, AlbumLightbox } from "../components/AlbumGrid";
import { HostEventForm } from "../components/HostEventForm";
import { PageTitle } from "../components/PageTitle";
import { SectionLabel } from "../components/SectionLabel";
import { getEvents, getGallery } from "../lib/content";
import { eventSchemas } from "../lib/schema";
import { seo } from "../lib/site";
import type { Event, GalleryAlbum } from "../lib/schemas";

export function meta({}: Route.MetaArgs) {
  return seo({
    path: "/events",
    title: "Skating Competitions and Event Organiser | Trueno Sports",
    description:
      "Roller skating championships that Trueno organises and competes in, with photos. Schools and cities can book a full event: timing, officials, medals.",
    jsonLd: eventSchemas(getEvents()),
  });
}

const SERVICE = [
  { title: "Timing and results", body: "Electronic or manual timing, heats, finals and a published results sheet the same day." },
  { title: "Categories and officials", body: "Age and discipline categories set to federation norms, with certified officials on the floor." },
  { title: "Track and safety", body: "Track marking, barriers, gear checks at the start line and a medical point on site." },
  { title: "Medals and ceremony", body: "Podium, medals, certificates — and the photographs that end up on this page." },
];

// With an album, a full-card button sits over the card and opens the album in the
// Lightbox. The Register link is raised above it so both stay clickable.
function EventCard({
  event,
  album,
  onOpenAlbum,
}: {
  event: Event;
  album?: GalleryAlbum;
  onOpenAlbum: (album: GalleryAlbum, trigger: HTMLElement) => void;
}) {
  return (
    <article className="group relative aspect-[4/3] overflow-hidden bg-carbon text-white">
      {album && (
        <button
          type="button"
          aria-label={`Open album: ${album.title}`}
          onClick={(e) => onOpenAlbum(album, e.currentTarget)}
          className="absolute inset-0 z-10 cursor-pointer border-2 border-transparent outline-none transition-colors duration-200 focus-visible:border-red"
        />
      )}
      <Picture
        image={event.poster}
        alt={event.name}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-carbon/95 via-carbon/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-6">
        <span className="inline-block -skew-x-[12deg] bg-red px-2 py-0.5 font-display text-xs font-bold uppercase tracking-[0.12em] text-white">
          <span className="inline-block skew-x-[12deg]">
            {event.sport} · {event.date}
          </span>
        </span>
        <h3 className="mt-3 font-display text-3xl font-extrabold leading-none sm:text-4xl">{event.name}</h3>
        <p className="mt-2 text-sm text-white/75">
          {event.venue}, {event.state}
        </p>
        <p className="mt-2 max-w-md text-sm text-white/85">{event.description}</p>
        {event.registrationUrl && (
          <a
            href={event.registrationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-20 mt-4 inline-block font-display text-base font-bold uppercase tracking-[0.08em] text-thunder underline underline-offset-4"
          >
            Register →
          </a>
        )}
      </div>
    </article>
  );
}

export default function Events() {
  const events = getEvents();
  const albums = getGallery();
  const upcoming = events.filter((event) => event.status === "upcoming");
  const organised = events.filter((event) => event.status === "past" && event.role === "organised");
  const attended = events.filter((event) => event.status === "past" && event.role === "attended");
  const eventAlbums = albums.filter((album) => album.kind === "event");

  const [openAlbum, setOpenAlbum] = useState<{ album: GalleryAlbum; trigger: HTMLElement } | null>(null);
  const renderCard = (event: Event) => {
    const album = event.albumSlug ? albums.find((a) => a.slug === event.albumSlug) : undefined;
    return (
      <EventCard
        key={event.slug}
        event={event}
        album={album}
        onOpenAlbum={(a, trigger) => setOpenAlbum({ album: a, trigger })}
      />
    );
  };

  return (
    <main>
      <section className="bg-carbon px-6 pt-16 pb-12 text-white md:pt-24 md:pb-16">
        <div className="mx-auto max-w-[1200px]">
          <PageTitle label="Roller skating competitions and events">
            Race day is the <span className="text-thunder">point.</span>
          </PageTitle>
          <p className="mt-6 max-w-2xl text-body text-white/80">
            Training is for Tuesday. Events are why. Trueno organises its own championships and
            enters its skaters in district, state and national meets through the year. First time?
            Read{" "}
            <Link
              to="/guides/skating-competitions-india"
              className="font-semibold text-white underline decoration-thunder decoration-2 underline-offset-4 hover:text-thunder"
            >
              how to enter a skating competition
            </Link>
            .
          </p>
        </div>
      </section>

      {upcoming.length > 0 && (
        <Reveal>
          <section className="px-6 py-16 md:py-24">
            <div className="mx-auto max-w-[1200px]">
              <SectionLabel index="01">Upcoming</SectionLabel>
              <h2 className="font-display text-h2 font-extrabold text-carbon">Next on the calendar</h2>
              <div className="mt-10 grid gap-4 md:grid-cols-2">
                {upcoming.map(renderCard)}
              </div>
            </div>
          </section>
        </Reveal>
      )}

      <Reveal>
        <section className="px-6 py-16 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <SectionLabel index={upcoming.length > 0 ? "02" : "01"}>Organised by Trueno</SectionLabel>
            <h2 className="font-display text-h2 font-extrabold text-carbon">Our championships</h2>
            {organised.length > 0 ? (
              <div className="mt-10 grid gap-4 md:grid-cols-2">
                {organised.map(renderCard)}
              </div>
            ) : (
              <p className="mt-6 text-body text-ash">The next Trueno-run championship will be announced here.</p>
            )}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="bg-mist px-6 py-16 md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <SectionLabel index={upcoming.length > 0 ? "03" : "02"}>Trueno skaters competed</SectionLabel>
            <h2 className="font-display text-h2 font-extrabold text-carbon">On the start line</h2>
            {attended.length > 0 ? (
              <div className="mt-10 grid gap-4 md:grid-cols-2">
                {attended.map(renderCard)}
              </div>
            ) : (
              <p className="mt-6 text-body text-ash">Results from the season will be posted here.</p>
            )}
          </div>
        </section>
      </Reveal>

      {eventAlbums.length > 0 && (
        <Reveal>
          <section className="px-6 py-16 md:py-24">
            <div className="mx-auto max-w-[1200px]">
              <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                <div>
                  <SectionLabel>Albums</SectionLabel>
                  <h2 className="font-display text-h2 font-extrabold text-carbon">From the track</h2>
                </div>
                <Button href="/gallery" variant="ghost">
                  Full gallery
                </Button>
              </div>
              <div className="mt-10">
                <AlbumGrid albums={eventAlbums} columns={2} />
              </div>
            </div>
          </section>
        </Reveal>
      )}

      <Reveal>
        <section className="bg-carbon px-6 py-16 text-white md:py-24">
          <div className="mx-auto max-w-[1200px]">
            <SectionLabel onDark>Event delivery</SectionLabel>
            <h2 className="max-w-3xl font-display text-h2 font-extrabold text-white">
              We run the whole thing. <span className="text-thunder">You host it.</span>
            </h2>
            <div className="mt-10 grid gap-8 md:grid-cols-4">
              {SERVICE.map((item, index) => (
                <div key={item.title} className="border-t-2 border-red pt-5">
                  <p className="font-display text-sm font-bold tracking-[0.12em] text-red">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold leading-none text-white">{item.title}</h3>
                  <p className="mt-3 text-body text-white/75">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section id="host" className="scroll-mt-20 px-6 py-16 md:py-24">
          <div className="mx-auto max-w-[800px]">
            <SectionLabel>Host an event</SectionLabel>
            <h2 className="font-display text-h2 font-extrabold text-carbon">
              Bring a Trueno-run event to your city
            </h2>
            <p className="mt-4 text-body text-ash">
              Tell us the event type, your preferred date and expected participants. We come back
              with timing, categories and officials.
            </p>
            <HostEventForm />
          </div>
        </section>
      </Reveal>

      {openAlbum && (
        <AlbumLightbox
          key={openAlbum.album.slug}
          album={openAlbum.album}
          onClose={() => setOpenAlbum(null)}
          returnFocusTo={openAlbum.trigger}
        />
      )}
    </main>
  );
}
