import Image from "next/image";
import type { Project } from "@/lib/content";
import { ImagePlaceholder } from "@/components/image-placeholder";
import { LottiePlayer } from "@/components/lottie-player";
import { ProjectVideo } from "@/components/project-video";

/** A project's clip, animation or still, shared by its card and its page. */
export function ProjectMedia({ project, sizes }: { project: Project; sizes: string }) {
  if (!project.video && !project.lottieSrc && !project.image) {
    return (
      <ImagePlaceholder
        // "[ ]" labels are notes to self about a missing asset, not captions.
        label={project.imageLabel.startsWith("[ ]") ? undefined : project.imageLabel}
        ratio={project.imageRatio}
        className="rounded-none border-0"
        captionInside
      />
    );
  }

  return (
    <div
      className="relative w-full overflow-hidden bg-background-soft"
      style={{ aspectRatio: project.imageRatio }}
    >
      {project.video ? (
        <ProjectVideo video={project.video} title={project.title} />
      ) : project.lottieSrc ? (
        <LottiePlayer src={project.lottieSrc} />
      ) : project.image ? (
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes={sizes}
          className="object-cover"
        />
      ) : null}
    </div>
  );
}
