export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-gray-500 text-sm">
          <span className="font-semibold text-primary">IFCE</span>
          <span>
            © {new Date().getFullYear()} Instituto Federal do Ceará. Todos os
            direitos reservados.
          </span>
        </div>
        <div className="flex gap-4 text-sm text-gray-500">
          <a href="#" className="hover:text-primary">
            Suporte
          </a>
          <a href="#" className="hover:text-primary">
            Privacidade
          </a>
          <a href="#" className="hover:text-primary">
            Termos de Uso
          </a>
        </div>
      </div>
    </footer>
  );
}
