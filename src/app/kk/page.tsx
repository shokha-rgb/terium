import { HomeView } from "@/views/home";
import { getDict } from "@/i18n";

export default function Page() {
  return <HomeView t={getDict("kk")} />;
}
