import SVGIcons from "@/components/SVGIcons";
import SVGLines from "@/components/SVGLines";
import SVGSignature from "@/components/SVGSignature";

export default function Home() {
  return (
    <main className="mx-auto py-20 space-y-10 flex h-screen w-full flex-col items-center bg-gray-50">
      {/* <SVGIcons /> */}
      {/* <SVGLines /> */}
      <SVGSignature />
    </main>
  );
}
