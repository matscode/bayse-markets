import Image from "next/image";
import Button from "@/components/Button";
import EventSelect from "./EventSelect";

export default function Navbar() {
  return (
    <nav className="bg-white py-4 flex justify-between items-center">
      <div className="flex items-center space-x-4">
        <Image
          src="/assets/images/bayse-logo.png"
          alt="Bayse Logo"
          width={141}
          height={34}
        />

        <EventSelect />
      </div>

      <div className="flex items-center space-x-4">
        <section className="flex items-center space-x-6">
          <section className="text-center font-medium">
            <div className="text-gray-400 text-xs">Portfolio</div>
            <div className="text-[#30A159] font-archivo leading-normal">
              ₦200k
            </div>
          </section>

          <section className="text-center font-medium">
            <div className="text-gray-400 text-xs">Cash</div>
            <div className="text-[#30A159] font-archivo leading-normal">
              ₦300k
            </div>
          </section>
        </section>

        <Button>Deposit</Button>

        <section className="flex items-center space-x-2">
          <Button variant="transparent" className="px-2">
            <Image
              src="/assets/images/bell.svg"
              alt="Bell"
              width={18}
              height={18}
            />
          </Button>
          <Button variant="transparent" className="px-2">
            <Image
              src="/assets/images/bookmark.svg"
              alt="Bookmark"
              width={18}
              height={18}
            />
          </Button>
        </section>

        <Image
          className="w-9 h-9 bg-gray-300 rounded-full"
          src="/assets/images/photo.png"
          alt="User Avatar"
          width={36}
          height={36}
        />
      </div>
    </nav>
  );
}