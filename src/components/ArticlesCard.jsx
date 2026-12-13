import { cn } from '@/lib/utils';

const colorVariant = [
  "bg-[#18181b] hover:bg-[#27272a]",
];

export default function ArticlesCard({ header, posts }) {
  return (
    <section
      className={cn(
        'w-full  px-4 py-8',
      )}
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col items-center gap-4 text-center md:mb-16">
          <h2 className="text-foreground max-w-2xl text-3xl leading-tight font-semibold tracking-tight sm:text-4xl md:text-[2.75rem]">
            {header.heading}
          </h2>

          <p className="text-muted-foreground max-w-lg text-sm leading-relaxed sm:text-base">
            {header.description}
          </p>

          <a href={header.ctaHref}>{header.ctaText}</a>

        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => {
            const card = (
              <article
                key={post.id}
                className={cn(
                  'group relative flex min-h-[360px] flex-col justify-between rounded-4xl p-6 transition-colors duration-300 sm:p-7',
                  colorVariant[index % colorVariant.length],
                )}
              >
                <div className="flex flex-1 flex-col">
                  <div className="flex items-center justify-between">
                    <span className="text-foreground/80 text-md font-bold">
                      {post.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-center py-6">
                    <div className="h-32 overflow-hidden">
                      <div className="flex flex-col transition-transform duration-500 ease-in-out group-hover:-translate-y-32">

                        <h3 className="flex h-32 shrink-0 items-center text-4xl font-medium leading-[1.2] tracking-tight text-foreground">
                          {post.title}
                        </h3>
                        <p className="flex h-32 shrink-0 items-center text-[15px] leading-snug text-white/70 line-clamp-3">
                          {post.description}
                        </p>

                      </div>
                    </div>
                  </div>
                  

                  <div className="flex items-center justify-between gap-2">
                    <div className="ml-auto flex items-center justify-center rounded-md border border-white/30 bg-background/20 dark:bg-white/20 backdrop-blur-sm px-4 py-1.5 text-xs font-semibold text-zinc-50 transition-transform duration-300">
                      Read
                    </div>
                  </div>

                </div>
              </article>
            );

            return card;
          })}
        </div>
      </div>
    </section>
  );
}