import Link from 'next/link';
import Image from 'next/image';

const Header = () => {
  return (
    <header className="overflow-hidden bg-hero1 bg-[length:100%_780px] bg-no-repeat pb-8 md:bg-cover" id="home">
      <div className="container w-full">
        <nav className="flex h-16 w-full flex-shrink-0 items-center justify-between px-5 pt-6 md:pt-5">
          <Link href="/" className="flex min-w-max items-center justify-center space-x-2">
            <div className="relative h-[50px] w-[50px] overflow-hidden sm:h-[45px] sm:w-[45px]">
              <Image
                alt="HYPERGECKO LOGO"
                src="/images/logo_w.png"
                fill
                style={{ objectFit: 'contain' }}
              />
            </div>
            <h2 className="hidden font-bold sm:text-lg lg:text-2xl sm:block">HYPERGECKO</h2>
          </Link>
          <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" className="cursor-pointer rounded bg-linear2 text-3xl shadow-sm sm:hidden" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"></path>
          </svg>
        </nav>
      </div>
    </header>
  );
};

export default Header;