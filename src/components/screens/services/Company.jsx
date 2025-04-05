import { Marquee } from "@/components/magicui/marquee";
import { reviews } from "@/data/home";
import { cn } from "@/lib/utils";

const firstRow = reviews.slice(0, reviews.length / 2);
const secondRow = reviews.slice(reviews.length / 2);

const ReviewCard = ({ img, body }) => {
  return (
    <figure
      className={cn(
        "relative h-full w-64 cursor-pointer overflow-hidden rounded-xl border p-4 ",
        // light styles
        "border-gray-950/[.1] bg-gray-950/[.01] hover:bg-gray-950/[.05]",
        // dark styles
        "dark:border-gray-50/[.1] dark:bg-gray-50/[.10] dark:hover:bg-gray-50/[.15]"
      )}
    >
      <div className="flex flex-row items-center gap-1 ">
        <img
          className=""
          alt=""
          src={img}
        />
      </div>
    </figure>
  );
};

export function Company() {
  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
      <Marquee
        pauseOnHover
        reverse={false}
        className="[--duration:20s]"
      >
        {firstRow.map((review, index) => (
          <ReviewCard
            key={index}
            {...review}
          />
        ))}
      </Marquee>
      <div className=" pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background "></div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background"></div>
    </div>
  );
}
