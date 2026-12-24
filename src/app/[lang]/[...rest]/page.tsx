import { notFound } from "next/navigation";

export { generateMetadata } from "../not-found";

/** Unknown URLs land here so the 404 page renders inside the layout, in the right language. */
export default function UnknownPage() {
  notFound();
}
