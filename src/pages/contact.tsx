import { MdMailOutline } from "react-icons/md";
import { Button } from "@/components/ui/button";
import PageHero from "@/components/ui/pageHero";

export default function Contact() {
  return (
    <main className="flex min-h-[70svh] flex-col">
      <PageHero
        title="Contact Us"
        subtitle="Have a question? Reach us and we will get in touch with you as soon as possible."
        art="yohane"
        alone
      >
        <Button asChild size="lg">
          <a href="mailto:contact@datenshi.pw">
            <MdMailOutline size={22} />
            contact@datenshi.pw
          </a>
        </Button>
      </PageHero>
    </main>
  );
}
