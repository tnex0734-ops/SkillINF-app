import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HOME_EXPLORE_MORE_ASSETS } from '@/data/assets';

interface ExploreMoreCardsProps {
  onOpenTracks: () => void;
  onOpenProjects: () => void;
}

/**
 * Illustrated discovery cards displayed strictly when no active incomplete learning
 * item exists on Home. Uses supplied artwork with zero nested inner-card boxes.
 */
export const ExploreMoreCards: React.FC<ExploreMoreCardsProps> = ({
  onOpenTracks,
  onOpenProjects,
}) => {
  return (
    <section aria-labelledby="si-explore-more-heading" className="shrink-0">
      <h2
        id="si-explore-more-heading"
        className="text-[14px] font-semibold leading-tight text-[#15241C]"
      >
        Explore more
      </h2>

      <div className="mt-2 grid grid-cols-2 gap-3 max-[339px]:grid-cols-1">
        <a
          href="?screen=internship-results"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            onOpenTracks();
          }}
          className="si-hover-lift group relative flex min-h-[138px] flex-col justify-between overflow-hidden rounded-[20px] border border-[#D9E0D2] p-3 text-left transition-transform duration-150 active:scale-[0.99]"
          style={{
            background: 'linear-gradient(148deg, #F5F7EB 0%, #E4EDD6 100%)',
          }}
        >
          <div className="relative z-10 min-w-0">
            <strong className="block text-[13.5px] min-[390px]:text-[14px] font-semibold leading-[1.2] text-[#15241C]">
              Browse all tracks
            </strong>
            <span className="mt-1 block text-[11.5px] min-[390px]:text-[12px] leading-[1.3] text-[#526056]">
              Compare domains and durations
            </span>
          </div>

          <div className="relative z-10 mt-1.5 flex items-end justify-between gap-2">
            <span
              className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#15533A] text-[#F6F3E8] transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </span>

            <img
              src={HOME_EXPLORE_MORE_ASSETS.browseTracks}
              alt=""
              aria-hidden="true"
              width={800}
              height={600}
              loading="eager"
              className="-mr-1 -mb-1 h-[60px] w-[78px] min-[390px]:h-[64px] min-[390px]:w-[84px] shrink-0 object-contain object-right-bottom"
            />
          </div>
        </a>

        <a
          href="?screen=project-brief"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
            e.preventDefault();
            onOpenProjects();
          }}
          className="si-hover-lift group relative flex min-h-[138px] flex-col justify-between overflow-hidden rounded-[20px] border border-[#D9E0D2] p-3 text-left transition-transform duration-150 active:scale-[0.99]"
          style={{
            background: 'linear-gradient(148deg, #F1F3E5 0%, #DCE9D5 100%)',
          }}
        >
          <div className="relative z-10 min-w-0">
            <strong className="block text-[13.5px] min-[390px]:text-[14px] font-semibold leading-[1.2] text-[#15241C]">
              Explore projects
            </strong>
            <span className="mt-1 block text-[11.5px] min-[390px]:text-[12px] leading-[1.3] text-[#526056]">
              View project briefs and deliverables
            </span>
          </div>

          <div className="relative z-10 mt-1.5 flex items-end justify-between gap-2">
            <span
              className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#15533A] text-[#F6F3E8] transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </span>

            <div className="-mr-1 -mb-1 h-[60px] w-[82px] min-[390px]:h-[64px] min-[390px]:w-[88px] shrink-0 overflow-hidden rounded-[12px]">
              <img
                src={HOME_EXPLORE_MORE_ASSETS.exploreProjects}
                alt=""
                aria-hidden="true"
                width={800}
                height={600}
                loading="eager"
                className="h-full w-full object-cover object-[50%_46%] scale-[1.14]"
              />
            </div>
          </div>
        </a>
      </div>
    </section>
  );
};
