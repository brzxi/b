import { useState } from "react";

// Portfolio items data
const portfolioItems = [
  { id: 1, image: "/portfolio/BlueandBlackDynamicTypographicBrandInstagramPost.zip-1.png", title: "تصميم سوشيال ميديا", category: "social" },
  { id: 2, image: "/portfolio/BlueandBlackDynamicTypographicBrandInstagramPost.zip-2.png", title: "تصميم سوشيال ميديا", category: "social" },
  { id: 3, image: "/portfolio/BlueandBlackDynamicTypographicBrandInstagramPost.zip-3.png", title: "تصميم سوشيال ميديا", category: "social" },
  { id: 4, image: "/portfolio/BlueandBlackDynamicTypographicBrandInstagramPost.zip-4.png", title: "تصميم سوشيال ميديا", category: "social" },
  { id: 5, image: "/portfolio/IMG_7921.png", title: "تصميم هوية بصرية", category: "branding" },
  { id: 6, image: "/portfolio/IMG_7542.png", title: "تصميم شعار", category: "logo" },
  { id: 7, image: "/portfolio/IMG_7540.png", title: "تصميم شعار", category: "logo" },
  { id: 8, image: "/portfolio/IMG_7538.jpeg", title: "تصميم طباعي", category: "typography" },
  { id: 9, image: "/portfolio/IMG_7111.png", title: "تصميم إعلاني", category: "advertising" },
  { id: 10, image: "/portfolio/IMG_7112.png", title: "تصميم إعلاني", category: "advertising" },
  { id: 11, image: "/portfolio/IMG_7083.jpeg", title: "تصميم هوية بصرية", category: "branding" },
  { id: 12, image: "/portfolio/IMG_7084.jpeg", title: "تصميم هوية بصرية", category: "branding" },
  { id: 13, image: "/portfolio/IMG_7085.jpeg", title: "تصميم هوية بصرية", category: "branding" },
  { id: 14, image: "/portfolio/IMG_7032.png", title: "تصميم طباعي", category: "typography" },
  { id: 15, image: "/portfolio/IMG_7036.png", title: "تصميم طباعي", category: "typography" },
  { id: 16, image: "/portfolio/IMG_5972.jpeg", title: "تصميم إبداعي", category: "creative" },
  { id: 17, image: "/portfolio/IMG_5945.jpeg", title: "تصميم إبداعي", category: "creative" },
  { id: 18, image: "/portfolio/دونعنوان(700x1000بيكسل)-3.jpeg", title: "تصميم ملصق", category: "poster" },
  { id: 19, image: "/portfolio/دونعنوان(700x1000بيكسل)-2.jpeg", title: "تصميم ملصق", category: "poster" },
  { id: 20, image: "/portfolio/uy6fyfcyv.png", title: "تصميم رقمي", category: "digital" },
  { id: 21, image: "/portfolio/dydyfy.png", title: "تصميم رقمي", category: "digital" },
  { id: 22, image: "/portfolio/IMG_1673.png", title: "تصميم ثلاثي الأبعاد", category: "3d" },
  { id: 23, image: "/portfolio/IMG_1681.png", title: "تصميم ثلاثي الأبعاد", category: "3d" },
  { id: 24, image: "/portfolio/IMG_1676.png", title: "تصميم ثلاثي الأبعاد", category: "3d" },
];

const categories = [
  { id: "all", label: "الكل" },
  { id: "branding", label: "هوية بصرية" },
  { id: "logo", label: "شعارات" },
  { id: "social", label: "سوشيال ميديا" },
  { id: "typography", label: "طباعة" },
  { id: "3d", label: "ثلاثي الأبعاد" },
];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredItems =
    selectedCategory === "all"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen py-20">
      <div className="container">
        {/* Header */}
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight">
            معرض <span className="text-primary">الأعمال</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            مجموعة مختارة من أعمالي في التصميم الجرافيكي، تعكس أسلوبي الجريء والمميز
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-2 rounded-sm font-semibold text-sm transition-all ${
                selectedCategory === category.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-foreground hover:bg-primary/10"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative aspect-square overflow-hidden bg-muted rounded-sm cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center text-white">
                  <h3 className="text-xl font-bold">{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">لا توجد أعمال في هذا التصنيف</p>
          </div>
        )}
      </div>
    </div>
  );
}

