import { Award, Briefcase, Lightbulb, Target } from "lucide-react";

export default function About() {
  const skills = [
    "Adobe Photoshop",
    "Adobe Illustrator",
    "Figma",
    "Adobe InDesign",
    "After Effects",
    "Blender 3D",
    "HTML/CSS",
    "JavaScript",
  ];

  const values = [
    {
      icon: Target,
      title: "الدقة",
      description: "أهتم بأدق التفاصيل في كل تصميم لضمان النتيجة المثالية",
    },
    {
      icon: Lightbulb,
      title: "الإبداع",
      description: "أبحث دائماً عن حلول بصرية مبتكرة وغير تقليدية",
    },
    {
      icon: Briefcase,
      title: "الاحترافية",
      description: "التزام تام بالمواعيد والجودة في جميع المشاريع",
    },
    {
      icon: Award,
      title: "التميز",
      description: "أسعى لتقديم تصاميم تتفوق على التوقعات",
    },
  ];

  return (
    <div className="min-h-screen py-20">
      <div className="container max-w-5xl">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight">
            من <span className="text-primary">أنا</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            مصمم جرافيك شغوف بتحويل الأفكار إلى تصاميم بصرية قوية ومؤثرة
          </p>
        </div>

        {/* About Content */}
        <div className="space-y-16">
          {/* Story */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">قصتي</h2>
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                أنا مصمم جرافيك متخصص في الهوية البصرية والتصميم الجريء. بدأت رحلتي في عالم التصميم منذ أكثر من 5 سنوات، وخلال هذه الفترة عملت على أكثر من 50 مشروعاً متنوعاً.
              </p>
              <p>
                أسلوبي في التصميم يتميز بالجرأة والوضوح، حيث أركز على استخدام الألوان القوية والخطوط العريضة لإيصال الرسائل بشكل مباشر ومؤثر. أؤمن بأن التصميم الجيد يجب أن يكون بسيطاً وقوياً في نفس الوقت.
              </p>
              <p>
                بالإضافة إلى التصميم الجرافيكي، لدي معرفة بسيطة بالبرمجة (HTML/CSS/JavaScript)، مما يمكنني من فهم كيفية تحويل التصاميم إلى منتجات رقمية قابلة للاستخدام.
              </p>
            </div>
          </div>

          {/* Values */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">قيمي</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {values.map((value) => (
                <div
                  key={value.title}
                  className="p-6 bg-muted rounded-sm space-y-3"
                >
                  <value.icon size={32} className="text-primary" />
                  <h3 className="text-xl font-bold">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">مهاراتي</h2>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <div
                  key={skill}
                  className="px-6 py-3 bg-primary text-primary-foreground rounded-sm font-semibold"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

