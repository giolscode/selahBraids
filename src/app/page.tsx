import Image from "next/image";
import { Button } from "@/components/ui/button";

const photos = [
  { src: "/realisations/p1.jpg", alt: "Braids longues aux pointes bouclées", width: 215, height: 460 },
  { src: "/realisations/p2.jpg", alt: "Nattes et braids, vue de face", width: 280, height: 380 },
  { src: "/realisations/p3.jpg", alt: "Knotless braids, séparations en losanges", width: 325, height: 410 },
  { src: "/realisations/p4.jpg", alt: "Nattes homme, motif croisé", width: 350, height: 360 },
];

export default function Home() {
  return (
    <div className="background">
      <main className="main">
        <div className="first-section">
          <div className="first-section-left">
            {photos.map((photo, i) => (
              <Image
                key={photo.src}
                className="first-section-left__photo"
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 760px) 30vw, 20vw"
                preload={i < 2}
              />
            ))}
          </div>

          <div className="first-section-right">
            <h1 className="first-section-right__title1">Selahair</h1>
            <h2 className="first-section-right__title2">
              Rayonne de l&apos;intérieur, resplendis à l&apos;extérieur.
            </h2>
            <hr />
            <p className="first-section-right__p">
              Je réalise toutes sortes de coiffures afro et protectrices
              adaptées à vos envies, avec soin et patience.
            </p>

            <div className="first-section-right__CTA">
              <Button
                className="first-section-right__CTA__button"
                variant="default"
              >
                Demander un créneau
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
