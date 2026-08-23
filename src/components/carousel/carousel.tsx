import { ArrowUpRight, Github } from "lucide-react";

interface CarouselProps {
  className?: string;
  list?: {
    title: string;
    description: string;
    image: string;
    liveLink: string;
    repoLink: string;
    width?: number;
    height?: number;
  }[];
}
const Carousel: React.FC<CarouselProps> = ({ className = "", list = [] }) => {
  return (
    <div className={`relative p-6 overflow-auto sm:overflow-hidden ${className}`}>
      <ul
        className="flex my-6 gap-4 md:gap-10 overflow-x-auto scroll-smooth md:overflow-y-auto md:h-full md:flex-col md:max-w-2xl"
        data-vscroll
      >
        {list.map(
          ({ title, description, image, liveLink, repoLink, width, height }, index) => (
            <li className="min-w-[320px] md:min-w-0" key={`${title}-${index}`}>
              <img
                src={image}
                alt={title}
                width={width ?? 1080}
                height={height ?? 740}
                loading="lazy"
                decoding="async"
                className="h-auto mx-auto max-w-[75%]"
              />
              <div className="mt-10 w-3/4 mx-auto">
                <h2 className="font-bold text-3xl font-editorial italic capitalize mb-6">
                  {title}
                </h2>
                <p className="mb-6 text-xl font-inter capitalize">
                  {description}
                </p>
                <div className="flex items-center justify-between gap-2">
                  <a href={liveLink} target="_blank" rel="noopener noreferrer">
                    <div className="flex items-center gap-2">
                      <p className="text-2xl uppercase font-inter">live</p>
                      <ArrowUpRight className="inline-flex items-center" aria-hidden="true" />
                    </div>
                  </a>
                  <a
                    href={repoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${title} source code on GitHub`}
                  >
                    <Github aria-hidden="true" />
                  </a>
                </div>
              </div>
            </li>
          )
        )}
      </ul>
    </div>
  );
};

export default Carousel;