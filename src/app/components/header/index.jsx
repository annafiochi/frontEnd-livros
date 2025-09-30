'use client';

import { MenuOutlined, UserOutlined, InfoCircleOutlined } from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function Header() {
  const router = useRouter();

  return (
    <header className="bg-white/80 backdrop-blur-sm px-4 py-3 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <MenuOutlined className="text-[var(--primary-purple)] text-lg md:hidden" />
          
          {/* Logo */}
          <button 
            onClick={() => router.push('/')}
            className="transition-transform hover:scale-105"
          >
            <Image
              src="/images/logo.png"
              alt="LOOB - Logo"
              width={100}
              height={100}
              className="object-contain cursor-pointer"
            />
          </button>
        </div>
        <div className="hidden md:flex items-center">
          <span className="text-[var(--text-dark)] font-medium">
            Bem vindo de volta <span className="text-[var(--primary-purple)]">Leitor(a)</span>!
          </span>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => router.push('/sobre-mim')}
            className="w-10 h-10 bg-[var(--primary-purple)] hover:bg-[var(--primary-purple)]/90 text-white rounded-full flex items-center justify-center transition-colors"
            title="Sobre Mim"
          >
            <InfoCircleOutlined className="text-lg" />
          </button>
          <button 
            onClick={() => router.push('/perfil')}
            className="w-10 h-10 bg-[var(--primary-purple)] hover:bg-[var(--primary-purple)]/90 text-white rounded-full flex items-center justify-center transition-colors"
          >
            <UserOutlined className="text-lg" />
          </button>
        </div>
      </div>
    </header>
  );
}
