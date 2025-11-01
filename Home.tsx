import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Geometric Shapes */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      {/* Hero Content */}
      <div className="container text-center space-y-8 py-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-semibold">
          <Sparkles size={16} />
          <span>مصمم جرافيك محترف</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-tight">
          تصاميم
          <br />
          <span className="text-primary">جريئة</span> ومميزة
        </h1>

        {/* Subheading */}
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          أحول أفكارك إلى تصاميم بصرية قوية تترك أثراً. أسلوب جريء، ألوان واضحة، ورسائل مباشرة.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link href="/portfolio">
            <Button size="lg" className="text-base font-semibold gap-2 group">
              استكشف أعمالي
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Button>
          </Link>
          <Link href="/contact">
            <Button size="lg" variant="outline" className="text-base font-semibold">
              تواصل معي
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto pt-12">
          <div className="space-y-1">
            <div className="text-4xl font-black text-primary">50+</div>
            <div className="text-sm text-muted-foreground">مشروع مكتمل</div>
          </div>
          <div className="space-y-1">
            <div className="text-4xl font-black text-primary">30+</div>
            <div className="text-sm text-muted-foreground">عميل سعيد</div>
          </div>
          <div className="space-y-1">
            <div className="text-4xl font-black text-primary">5+</div>
            <div className="text-sm text-muted-foreground">سنوات خبرة</div>
          </div>
        </div>
      </div>
    </div>
  );
}

