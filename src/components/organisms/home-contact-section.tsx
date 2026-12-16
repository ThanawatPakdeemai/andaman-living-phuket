import { ContactForm } from "@/components/molecules/contact-form";
import { LineQr } from "@/components/atoms/line-qr";
import { Icon } from "@/components/atoms/icon";
import { site } from "@/lib/site";

export function HomeContactSection() {
  return (
    <section id="contact-us" className="py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-4 md:px-6 flex flex-col gap-8">
        <div className="text-center flex flex-col items-center gap-2.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-primary">
            <Icon name="waves" size={16} />
            <span className="font-label text-label-md">ค้นหา ซื้อขาย เช่า อสังหาฯ ภูเก็ต ครบจบในที่เดียว</span>
          </div>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">พร้อมดูแลทุกก้าวของการมีบ้านในภูเก็ต</h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-2xl text-pretty">
            ปรึกษาการซื้อขาย เช่า หรือนัดชมโครงการในภูเก็ตผ่าน LINE Official หรือส่งข้อความถึงทีมงานโดยตรง
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <div className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-6 md:p-8 flex flex-col items-center justify-center text-center gap-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-line-brand text-on-line-brand">
              <Icon name="qr_code_2" size={18} />
              <span className="font-label text-label-md">LINE Official Account</span>
            </div>
            <div className="bg-light-surface-container-lowest p-4 rounded-lg border border-light-outline-variant shadow-sm">
              <LineQr size="w-52 h-52 md:w-60 md:h-60" alt="QR Code LINE Official สำหรับติดต่อทีมงานอสังหาริมทรัพย์ภูเก็ต" />
            </div>
            <div className="flex flex-col gap-1">
              <p className="font-title text-title-md text-light-on-surface">สแกน QR Code เพื่อแอด LINE</p>
              <p className="font-body text-body-md text-light-on-surface-variant">ID: {site.lineId} · ตอบกลับทุกวัน 09:00–20:00 น.</p>
            </div>
          </div>

          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 md:p-8 shadow-sm flex flex-col justify-between gap-5">
            <div className="flex flex-col gap-1">
              <h3 className="font-title text-title-lg text-light-on-surface">Contact Us</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">ส่งรายละเอียดความต้องการของคุณ แล้วทีมเอเจนต์ภูเก็ตจะติดต่อกลับโดยเร็ว</p>
            </div>
            <ContactForm
              variant="home"
              titlePlaceholder="หัวข้อที่ต้องการติดต่อ เช่น สนใจนัดชมบ้านโซนราไวย์"
              descPlaceholder="รายละเอียดเพิ่มเติม งบประมาณ หรือช่วงเวลาที่สะดวกให้ติดต่อกลับ..."
              success="ส่งข้อความเรียบร้อยแล้ว ทีมงานจะติดต่อกลับทางอีเมล"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
