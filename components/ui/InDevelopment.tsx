import { type } from "@/lib/site";

export default function InDevelopment() {
  return <span className={`${type.label} shrink-0 rounded-[4px] bg-sky px-1.5 py-0.5 text-navy`}>In development</span>;
}
