import { site } from "@/config/site";
import { BookButton } from "./BookingModal";
import { Icon } from "./Icon";

/** Sticky call and quote buttons, phones and tablets only. */
export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-line bg-white p-2.5 shadow-[0_-6px_20px_-10px_rgba(18,48,58,0.4)] lg:hidden">
      <a href={`tel:${site.phoneHref}`} className="btn min-h-12 border-2 border-teal text-teal"><Icon name="phone" className="h-5 w-5" />Call</a>
      <BookButton className="btn min-h-12 bg-teal text-white">{site.cta.bookShort}</BookButton>
    </div>
  );
}
