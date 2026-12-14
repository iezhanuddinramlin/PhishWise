import Autoplay from "embla-carousel-autoplay"
import { Link } from "react-router-dom"
import Article from "../data/Article.js"

import { Card } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

export function Pattern() {
  return (
    <Carousel
      plugins={[
        Autoplay({
          delay: 2000,
        }),
      ]}
      className="w-full max-w-xs"
    >
      <CarouselContent>
        {Article.map((article) => (
          <CarouselItem key={article.id}>
            <div className="p-1">
              <Card className="relative aspect-square overflow-hidden border-0 p-0">
                <Link to={`/individual-article/${article.slug}`}>
                  <img
                    key={article.id}
                    src={article.image}
                    alt={article.title}
                    width={800}
                    height={800}
                    className="h-full w-full object-cover"
                  />
                </Link>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}