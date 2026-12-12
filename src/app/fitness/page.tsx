import { permanentRedirect } from "next/navigation";

export default function FitnessRedirect() {
  permanentRedirect("/blog/category/fitness");
}
