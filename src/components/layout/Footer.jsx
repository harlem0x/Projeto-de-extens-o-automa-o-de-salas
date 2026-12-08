import React from 'react';
import { BottomWaveDecoration } from './BottomWave';

export default function Footer() {
  return (
    <footer className="mt-auto shrink-0 border-t border-gray-200 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 pt-7 sm:pt-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <div>
            <p className="text-lg font-bold tracking-tight text-[#086B43]">AUTOCET</p>
            <p className="text-sm text-gray-600 mt-1">Sistema de Automação UNI-CET</p>
          </div>
          <div className="sm:text-right">
            <p className="text-base font-semibold text-[#26352E]">UNI-CET Centro Universitário</p>
            <p className="text-sm text-gray-600 mt-1">Projeto de extensão · Automação de salas</p>
          </div>
        </div>
        <p className="mt-5 text-sm text-gray-600 leading-relaxed">
          Desenvolvido pelas turmas <strong className="font-semibold text-[#26352E]">2024.2 e 2025.1</strong> do curso de{' '}
          <strong className="font-semibold text-[#26352E]">Sistemas para Internet</strong>.
        </p>
        <div className="mt-6 pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3 text-sm text-gray-600">
          <p>© {new Date().getFullYear()} UNI-CET</p>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#E9F5EC] px-3 py-1 text-[#086B43]">
            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#16834F]" />
            Ambiente de simulação IoT
          </span>
        </div>
      </div>
      <BottomWaveDecoration />
    </footer>
  );
}
