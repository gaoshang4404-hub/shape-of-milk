"use client";

const sections = [
  {
    title: "The Beginning",
    content:
      "SHAPE OF MILK was founded with a singular vision: to create hat accessories that transcend conventional fashion. Each piece is meticulously crafted to become an extension of the wearer's identity.",
  },
  {
    title: "The Craft",
    content:
      "Every creation begins with extensive research into materials, form, and function. We collaborate with skilled artisans who share our commitment to excellence, ensuring each piece meets our exacting standards.",
  },
  {
    title: "The Philosophy",
    content:
      "We believe that a hat is more than an accessory—it's a statement. Our designs balance timeless elegance with contemporary innovation, creating pieces that feel both familiar and fresh.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-14 lg:pt-16 pb-16">
      {/* Hero */}
      <div className="text-center py-16 lg:py-24 border-b border-border">
        <h1 className="text-2xl lg:text-3xl tracking-widest">
          About
        </h1>
        <p className="text-sm text-muted-foreground tracking-wide mt-4 max-w-lg mx-auto px-6">
          The story behind SHAPE OF MILK
        </p>
      </div>

      {/* Story Sections */}
      <div className="max-w-[800px] mx-auto px-6 lg:px-10">
        {sections.map((section, index) => (
          <div
            key={index}
            className="py-16 lg:py-24 border-b border-border last:border-b-0"
          >
            {/* Image Placeholder */}
            <div className="relative aspect-[16/9] bg-secondary mb-8 lg:mb-10">
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-muted-foreground text-sm">
                  Image {index + 1}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="text-center">
              <h2 className="text-base lg:text-lg tracking-widest uppercase mb-4">
                {section.title}
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {section.content}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Brand Values */}
      <div className="border-t border-border">
        <div className="max-w-[800px] mx-auto px-6 lg:px-10 py-16 lg:py-24">
          <h2 className="text-xs tracking-widest uppercase text-center mb-12">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            <div className="text-center">
              <h3 className="text-xs tracking-widest uppercase mb-3">
                Craftsmanship
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Every piece is handcrafted with meticulous attention to detail.
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-xs tracking-widest uppercase mb-3">
                Innovation
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                We push boundaries while respecting tradition.
              </p>
            </div>
            <div className="text-center">
              <h3 className="text-xs tracking-widest uppercase mb-3">
                Sustainability
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Mindful production for a better future.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
