import { successStories } from "@/data/successStories";
import Card from "@/components/common/Card";
import SectionTitle from "@/components/common/SectionTitle";
import Container from "@/components/common/Container";

export default function SuccessStories() {
  return (

    <section className="py-20 bg-white">

      <Container>

        <SectionTitle
          title="Success Stories"
          subtitle="Real stories of people whose lives changed through community support."
          center
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">

          {successStories.map((story) => (

            <Card
              key={story.id}
              className="overflow-hidden"
            >

              <div
                className="h-[240px] bg-cover bg-center transition-transform duration-500 hover:scale-105"
                style={{
                  backgroundImage: `url(${story.image})`,
                }}
              />

              <div className="p-6">

                <h3 className="text-xl font-bold">
                  {story.title}
                </h3>

                <p className="mt-4 text-gray-500 leading-7">
                  {story.description}
                </p>

              </div>

            </Card>

          ))}

        </div>

      </Container>

    </section>
  );
}