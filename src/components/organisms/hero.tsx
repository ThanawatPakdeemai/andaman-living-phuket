import { Icon } from "@/components/atoms/icon";
import { SearchCard } from "./search-card";

export function Hero() {
  return (
    <section className="bg-gradient-to-br from-light-primary via-light-tertiary to-light-secondary text-light-on-primary py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-8">
        <div className="max-w-3xl flex flex-col gap-3">
          <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-light-surface-container-lowest text-light-primary">
            <Icon name="explore" size={16} />
            <span className="font-label text-label-md">อสังหาริมทรัพย์ภูเก็ตและหมู่เกาะอันดามัน</span>
          </div>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
            ค้นหา ซื้อขาย และเช่าอสังหาฯ ท่ามกลางธรรมชาติภูเก็ต
          </h1>
          <p className="font-body text-body-lg text-light-on-primary-container text-pretty">
            คัดสรรบ้านเดี่ยว ทาวน์โฮม และคอนโดมิเนียมทำเลคุณภาพทั่วเกาะภูเก็ต พร้อมข้อมูลโครงการครบถ้วนและเครื่องมือคำนวณสินเชื่อทันที
          </p>
        </div>
        <SearchCard />
      </div>
    </section>
  );
}
