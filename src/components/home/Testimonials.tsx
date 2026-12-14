import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";
import Card from "@/components/common/Card";

const testimonials = [

  {
    name: "Arun Kumar",

    role: "Donor",

    message:
      "LunoHope made it easy to support verified medical emergencies with full transparency and updates.",
  },

  {
    name: "Meena Priya",

    role: "Requestor",

    message:
      "The community support helped my child continue education during a difficult financial situation.",
  },

  {
    name: "Rahul S",

    role: "Volunteer",

    message:
      "I love how the platform focuses on real impact and trustworthy verification processes.",
  },

];

export default function Testimonials() {
  return (

    <section className="py-20 bg-[#F8FAFC]">

      <Container>

        <SectionTitle
          title="Community Voices"
          subtitle="Experiences shared by donors, requestors, and volunteers from the LunoHope community."
          center
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">

          {testimonials.map((item, index) => (

            <Card
              key={index}
              className="p-8"
            >

              <div className="flex items-center gap-4">

                <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center text-xl font-bold text-blue-600">

                  {item.name.charAt(0)}

                </div>

                <div>

                  <h3 className="font-bold text-lg">
                    {item.name}
                  </h3>

                  <p className="text-gray-500 text-sm">
                    {item.role}
                  </p>

                </div>

              </div>

              <p className="mt-6 text-gray-600 leading-8">
                “{item.message}”
              </p>

            </Card>

          ))}

        </div>

      </Container>

    </section>
  );
}