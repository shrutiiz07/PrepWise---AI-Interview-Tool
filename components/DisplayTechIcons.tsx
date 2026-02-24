import Image from "next/image";

import { cn, getTechLogos } from "@/lib/utils";

const DisplayTechIcons = async ({ techStack }: TechIconProps) => {
  const techIcons = await getTechLogos(techStack);

  return (
    <div className="flex flex-row items-center gap-1">
      {techIcons.slice(0, 4).map(({ tech, url }, index) => (
        <div
          key={tech}
          className={cn(
            "relative group bg-gradient-to-br from-dark-200 to-dark-300 rounded-full p-2.5 flex flex-center border border-primary-200/20 transition-all duration-300 hover:scale-110 hover:border-primary-200/50 hover:shadow-lg",
            index >= 1 && "-ml-2"
          )}
        >
          <span className="tech-tooltip z-10">
            <div className="flex items-center gap-2">
              <Image
                src={url}
                alt={tech}
                width={16}
                height={16}
                className="rounded-sm"
              />
              <span className="font-medium">{tech}</span>
            </div>
          </span>

          <Image
            src={url}
            alt={tech}
            width={100}
            height={100}
            className="size-6 rounded-sm transition-transform duration-300 group-hover:scale-110"
          />
        </div>
      ))}
      
      {techStack.length > 4 && (
        <div className="relative group bg-gradient-to-br from-primary-200/20 to-primary-300/20 rounded-full p-2.5 flex flex-center border border-primary-200/30 transition-all duration-300 hover:scale-110 hover:border-primary-200/50 hover:shadow-lg -ml-2">
          <span className="tech-tooltip z-10">
            <span className="font-medium">+{techStack.length - 4} more</span>
          </span>
          <span className="text-xs font-bold text-primary-100">+{techStack.length - 4}</span>
        </div>
      )}
    </div>
  );
};

export default DisplayTechIcons;
