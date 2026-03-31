import { useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

type Project = {
  title: string;
  location: string;
  description: string;
  images: string[];
};

const projects: Project[] = [
  {
    title: "New Commercial Roof",
    location: "Springfield, NJ",
    description:
      "Installed a new roof on a commercial building — removed water-damaged areas and covered with new insulation and a TPO white membrane roof system.",
    images: [
      "https://www.jdavidroofing.net/wp-content/gallery/new-commercial-roof-springfield-nj/cover-photo.JPG",
      "https://www.jdavidroofing.net/wp-content/gallery/new-commercial-roof-springfield-nj/1-IMG_0027.JPG",
      "https://www.jdavidroofing.net/wp-content/gallery/new-commercial-roof-springfield-nj/2-IMG_0029.JPG",
      "https://www.jdavidroofing.net/wp-content/gallery/new-commercial-roof-springfield-nj/4-IMG_0004.JPG",
    ],
  },
  {
    title: "Metal Roof Restoration",
    location: "West Deptford, NJ",
    description:
      "Restored an existing metal corrugated roof using UNIFLEX Elastomeric fluid applied restoration system — stopped all leaks and provided a warranty.",
    images: [
      "https://www.jdavidroofing.net/wp-content/gallery/metal-roof-restoration-west-deptford/metal-roof-restoration-1.jpg",
      "https://www.jdavidroofing.net/wp-content/gallery/metal-roof-restoration-west-deptford/metal-roof-restoration-6.jpg",
      "https://www.jdavidroofing.net/wp-content/gallery/metal-roof-restoration-west-deptford/metal-roof-restoration-3.jpg",
      "https://www.jdavidroofing.net/wp-content/gallery/metal-roof-restoration-west-deptford/metal-roof-restoration-5.jpg",
    ],
  },
  {
    title: "New Roof & Skylights",
    location: "Holmdel, NJ",
    description:
      "Installed a sleek new roof and skylights on a charming home in Holmdel, New Jersey.",
    images: [
      "https://www.jdavidroofing.net/wp-content/gallery/new-roof-holmdel/holmdel2.jpg",
      "https://www.jdavidroofing.net/wp-content/gallery/new-roof-holmdel/holmdel1.jpg",
      "https://www.jdavidroofing.net/wp-content/gallery/new-roof-holmdel/holmdel6.jpg",
      "https://www.jdavidroofing.net/wp-content/gallery/new-roof-holmdel/holmdel4.jpg",
    ],
  },
  {
    title: "Metal Siding Installation",
    location: "Red Bank, NJ",
    description:
      "Installed Englert vertical corrugated metal siding on a new office/storefront building on Front Street in downtown Red Bank.",
    images: [
      "https://www.jdavidroofing.net/wp-content/gallery/red-brank-metal-siding/red-bank2.jpg",
      "https://www.jdavidroofing.net/wp-content/gallery/red-brank-metal-siding/red-bank3.jpg",
      "https://www.jdavidroofing.net/wp-content/gallery/red-brank-metal-siding/red-bank1.jpg",
      "https://www.jdavidroofing.net/wp-content/gallery/red-brank-metal-siding/red-bank4.jpg",
    ],
  },
  {
    title: "TPO Roof System",
    location: "Hackettstown, NJ",
    description:
      "Installed a brand new TPO Warranty Roof System on a 24,000 sq ft commercial roof to prepare for solar panel installation.",
    images: [
      "https://www.jdavidroofing.net/wp-content/gallery/tpo-roof-system-hackettstown-nj/tpo-roof-system-hackettstown-1.jpg",
      "https://www.jdavidroofing.net/wp-content/gallery/tpo-roof-system-hackettstown-nj/tpo-roof-system-hackettstown-2.jpg",
      "https://www.jdavidroofing.net/wp-content/gallery/tpo-roof-system-hackettstown-nj/tpo-roof-system-hackettstown-3.jpg",
      "https://www.jdavidroofing.net/wp-content/gallery/tpo-roof-system-hackettstown-nj/tpo-roof-system-hackettstown.jpg",
    ],
  },
  {
    title: "Courtyard Marriott",
    location: "Lebanon, NJ",
    description:
      "Commercial roofing project for the Courtyard Marriott hotel in Lebanon, New Jersey.",
    images: [
      "https://www.jdavidroofing.net/wp-content/gallery/courtyard-marriott/courtyard-marriott-1.jpg",
      "https://www.jdavidroofing.net/wp-content/gallery/courtyard-marriott/courtyard-marriott-2.jpg",
      "https://www.jdavidroofing.net/wp-content/gallery/courtyard-marriott/courtyard-marriott-3.jpg",
      "https://www.jdavidroofing.net/wp-content/gallery/courtyard-marriott/courtyard-marriott-4.jpg",
    ],
  },
  {
    title: "Strip Mall Roof",
    location: "Metuchen, NJ",
    description:
      "Removed non-working equipment and bulkhead structure, stopped multiple leaks, then installed a new Johns Manville TPO membrane roof over PolyIso insulation.",
    images: [
      "https://www.jdavidroofing.net/wp-content/gallery/metuchen-strip-mall-metuchen-nj/metuchen-strip-mall-1.jpg",
      "https://www.jdavidroofing.net/wp-content/gallery/metuchen-strip-mall-metuchen-nj/metuchen-strip-mall-2.jpg",
      "https://www.jdavidroofing.net/wp-content/gallery/metuchen-strip-mall-metuchen-nj/metuchen-strip-mall-3.jpg",
      "https://www.jdavidroofing.net/wp-content/gallery/metuchen-strip-mall-metuchen-nj/metuchen-strip-mall-4.jpg",
    ],
  },
  {
    title: "Metal Roof System",
    location: "Staten Island, NY",
    description:
      "Added ventilation to a newly restored metal roof system in Staten Island, New York.",
    images: [
      "https://www.jdavidroofing.net/wp-content/gallery/metal-roof-system-staten-island/metal-roof-system-staten-island-2.jpg",
      "https://www.jdavidroofing.net/wp-content/gallery/metal-roof-system-staten-island/metal-roof-system-staten-island-3.jpg",
      "https://www.jdavidroofing.net/wp-content/gallery/metal-roof-system-staten-island/metal-roof-system-staten-island-4.jpg",
      "https://www.jdavidroofing.net/wp-content/gallery/metal-roof-system-staten-island/metal-roof-system-staten-island-1.jpg",
    ],
  },
];

const ProjectGallery = () => {
  const [lightbox, setLightbox] = useState<{
    projectIdx: number;
    imageIdx: number;
  } | null>(null);

  const openLightbox = (projectIdx: number, imageIdx: number) => {
    setLightbox({ projectIdx, imageIdx });
  };

  const closeLightbox = () => setLightbox(null);

  const navigateImage = (direction: 1 | -1) => {
    if (!lightbox) return;
    const images = projects[lightbox.projectIdx].images;
    const newIdx =
      (lightbox.imageIdx + direction + images.length) % images.length;
    setLightbox({ ...lightbox, imageIdx: newIdx });
  };

  return (
    <section id="projects" className="py-24">
      <div className="container">
        <h2 className="font-display text-4xl md:text-5xl font-semibold text-center mb-4">
          Previous Projects
        </h2>
        <div className="gold-border-line my-4" />
        <p className="text-center text-body max-w-2xl mx-auto mb-14 text-lg">
          Photos from recent roofing projects across New Jersey and the
          Tri-State Area.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, pIdx) => (
            <div
              key={project.title + project.location}
              className="group cursor-pointer"
              onClick={() => openLightbox(pIdx, 0)}
            >
              <div className="relative overflow-hidden rounded-2xl border border-border aspect-[4/3]">
                <img
                  src={project.images[0]}
                  alt={`${project.title} - ${project.location}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-sm font-semibold text-foreground">
                    {project.title}
                  </p>
                  <p className="text-xs text-primary">{project.location}</p>
                </div>
              </div>
              <div className="mt-3 px-1">
                <p className="font-display text-sm font-semibold">
                  {project.title}
                </p>
                <p className="text-xs text-muted-foreground">
                  {project.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-sm flex items-center justify-center"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-foreground/70 hover:text-foreground z-10"
          >
            <X className="w-8 h-8" />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              navigateImage(-1);
            }}
            className="absolute left-4 md:left-8 text-foreground/70 hover:text-foreground z-10"
          >
            <ChevronLeft className="w-10 h-10" />
          </button>

          <div
            className="max-w-4xl max-h-[80vh] px-16"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={projects[lightbox.projectIdx].images[lightbox.imageIdx]}
              alt={projects[lightbox.projectIdx].title}
              className="max-w-full max-h-[70vh] object-contain rounded-lg mx-auto"
            />
            <div className="text-center mt-4">
              <p className="font-display text-lg font-semibold">
                {projects[lightbox.projectIdx].title}
              </p>
              <p className="text-sm text-primary">
                {projects[lightbox.projectIdx].location}
              </p>
              <p className="text-xs text-muted-foreground mt-2 max-w-lg mx-auto">
                {projects[lightbox.projectIdx].description}
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                {lightbox.imageIdx + 1} /{" "}
                {projects[lightbox.projectIdx].images.length}
              </p>
            </div>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              navigateImage(1);
            }}
            className="absolute right-4 md:right-8 text-foreground/70 hover:text-foreground z-10"
          >
            <ChevronRight className="w-10 h-10" />
          </button>
        </div>
      )}
    </section>
  );
};

export default ProjectGallery;
