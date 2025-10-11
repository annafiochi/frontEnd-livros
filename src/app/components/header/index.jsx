'use client';

import { MenuOutlined, InfoCircleOutlined } from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function Header() {
  const router = useRouter();

  return (
    <header className="bg-white/95 backdrop-blur-md px-2 sm:px-3 py-2 sm:py-2.5 sticky top-0 z-50 shadow-sm border-b border-gray-100">
      <div className="w-full flex items-center justify-between">
        <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
          <MenuOutlined className="text-[var(--primary-purple)] text-base sm:text-lg md:hidden" />
          
          {/* Logo */}
          <button 
            onClick={() => router.push('/')}
            className="transition-transform hover:scale-105 flex-shrink-0"
          >
            <Image
              src="/images/logo.png"
              alt="LOOB - Logo"
              width={60}
              height={60}
              className="object-contain cursor-pointer sm:w-[80px] sm:h-[80px]"
            />
          </button>
        </div>
        <div className="hidden lg:flex items-center flex-1 justify-center px-4">
          <span className="text-[var(--text-dark)] font-medium text-sm">
            Bem vindo de volta <span className="text-[var(--primary-purple)]">Leitor(a)</span>!
          </span>
        </div>
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          <button 
            onClick={() => router.push('/sobre-mim')}
            className="w-8 h-8 sm:w-10 sm:h-10 bg-[var(--primary-purple)] hover:bg-purple-700 text-white rounded-full flex items-center justify-center transition-all hover:scale-110 shadow-md hover:shadow-lg flex-shrink-0"
            title="Sobre Mim"
          >
            <InfoCircleOutlined className="text-sm sm:text-base" />
          </button>
        </div>
      </div>
    </header>
  );
}
