import { Btn, PageHead } from "@/components/ui";
export default function NotFound() {
  return <PageHead title="That page isn’t here" intro="It may have moved. Try the loans page, or ask the assistant."><Btn href="/loans">See our loans</Btn></PageHead>;
}
