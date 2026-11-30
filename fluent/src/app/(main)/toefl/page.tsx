import type { Metadata } from "next";
import { ToeflAcademy } from "./academy";

export const metadata: Metadata = {
  title: "TOEFL Academy",
  description: "Practise TOEFL reading, listening, speaking, and writing with Readdy.",
};

export default function ToeflPage() {
  return <ToeflAcademy />;
}
