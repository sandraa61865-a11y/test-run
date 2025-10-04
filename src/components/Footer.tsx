import Link from 'next/link';
import Image from 'next/image';

const Footer = () => {
  return (
    <footer className="container flex flex-col items-center justify-center border-t-[1px] border-t-slate-700/30 bg-ab bg-cover px-5 py-2 md:py-4">
      <div className="mb-5 flex w-full flex-col items-center justify-center sm:flex-row sm:justify-between">
        <div className="mb-5">
          <Link href="/" className="flex min-w-max items-center justify-center space-x-2">
            <div className="relative h-[50px] w-[50px] overflow-hidden md:h-[65px] md:w-[65px]">
              <Image
                alt="HYPERGECKO LOGO"
                src="/images/logo_w.png"
                fill
                style={{ objectFit: 'contain' }}
              />
            </div>
            <h2 className="hidden font-bold sm:text-lg lg:text-2xl">HYPERGECKO</h2>
          </Link>
        </div>
        <div className="flex cursor-pointer items-center space-x-4 text-xl text-primary-blue2 transition-all duration-500 hover:text-primary-green/70 sm:text-2xl md:space-x-6 md:text-xl">
          {/* Social Icons can be added here */}
        </div>
      </div>
      <p className="text-center text-sm leading-[30px] sm:text-base md:text-lg">Copyright ©{new Date().getFullYear()}. Made with love for you. All rights reserved</p>
    </footer>
  );
};

export default Footer;