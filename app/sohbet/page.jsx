import ChatClient from "../../components/ChatClient";

export const metadata = {
  title: "Sohbet",
  description: "ForzaX yapay zekâ asistanı: Mobile Legends kahramanları, buildler, counterlar ve eşyalar hakkında soru sor.",
  alternates: { canonical: "/sohbet" }
};

export default function ChatPage() {
  return <ChatClient />;
}
