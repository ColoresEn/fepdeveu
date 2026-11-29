import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import { db } from "@/lib/db";

interface ArtistPageProps {
  params: Promise<{ artistId: string }>;
}

export default function ArtistPage({ params }: ArtistPageProps) {
  return (
    <main className="page-frame artist-page">
      <Link className="artist-back-link" href="/murals">
        <ArrowLeft aria-hidden="true" /> Back to murals
      </Link>
      <Suspense fallback={<ArtistLoading />}>
        {params.then(({ artistId }) => (
          <ArtistContent artistId={artistId} />
        ))}
      </Suspense>
    </main>
  );
}

async function ArtistContent({ artistId }: { artistId: string }) {
  if (!/^[a-f\d]{24}$/i.test(artistId)) notFound();

  const artist = await db.user.findUnique({
    where: { id: artistId },
    select: {
      id: true,
      name: true,
      image: true,
    },
  });

  if (!artist) notFound();

  return (
    <>
      <header className="artist-heading">
        {artist.image ? (
          <Image
            src={artist.image}
            alt=""
            width={88}
            height={88}
            className="artist-avatar"
          />
        ) : (
          <span className="artist-avatar artist-avatar--fallback" aria-hidden="true">
            {artist.name.slice(0, 1).toUpperCase()}
          </span>
        )}
        <div>
          <h1>{artist.name}</h1>
          <p>Artist in the community</p>
        </div>
      </header>
      <section aria-labelledby="artist-murals-heading">
        <div className="collection-heading artist-collection-heading">
          <h2 id="artist-murals-heading">Shared murals</h2>
          <p>No murals have been shared yet.</p>
        </div>
      </section>
    </>
  );
}

function ArtistLoading() {
  return (
    <p className="empty-state" role="status">
      Loading artist...
    </p>
  );
}
