tailwind.config = {
  theme: {
    extend: {
      colors: {
        fondo: '#FFF9FB',
        crema: '#FFFFFF',
        tinta: '#4A3538',
        suave: '#7A6367',
        coral: '#D4543C',
        vivo: '#E06A55',
        rosa: '#F8C8DC',
        chicle: '#FFB7D5',
        rosita: '#FFF0F5',
        borde: '#EFA0BF'
      },
      fontFamily: {
        titulo: ['Fredoka', 'ui-rounded', 'system-ui', 'sans-serif'],
        cuerpo: ['Nunito', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        tarjeta: '0 10px 25px -5px rgba(248, 200, 220, 0.5)',
        puffy: 'inset 0 -4px 0 rgba(120, 30, 15, 0.18), inset 0 3px 0 rgba(255, 255, 255, 0.28), 0 8px 16px -4px rgba(212, 84, 60, 0.45)',
        fab: 'inset 0 -4px 0 rgba(120, 30, 15, 0.18), 0 10px 20px -4px rgba(212, 84, 60, 0.55)',
        toast: '0 10px 24px -6px rgba(74, 53, 56, 0.45)'
      },
      keyframes: {
        imprime: {
          from: { transform: 'translateY(-102%)' },
          to: { transform: 'none' }
        },
        sube: {
          '0%': { transform: 'translateY(0)', opacity: '0' },
          '12%': { opacity: '0.9' },
          '100%': { transform: 'translateY(-125vh)', opacity: '0.9' }
        },
        mece: {
          '0%, 100%': { transform: 'translateX(-9px) rotate(-7deg)' },
          '50%': { transform: 'translateX(9px) rotate(7deg)' }
        },
        pop: {
          '0%': { opacity: '0', transform: 'scale(0.4) rotate(-6deg)' },
          '60%': { opacity: '1', transform: 'scale(1.08) rotate(2deg)' },
          '100%': { opacity: '1', transform: 'none' }
        },
        corre: {
          from: { left: '4%' },
          to: { left: '100%' }
        },
        brinca: {
          '0%, 100%': { transform: 'translateY(0) rotate(-5deg) scale(1.06, 0.94)' },
          '50%': { transform: 'translateY(-11px) rotate(5deg) scale(0.96, 1.05)' }
        },
        deriva: {
          '0%, 100%': { transform: 'translateY(0) rotate(-8deg) scale(1)', opacity: '0.25' },
          '50%': { transform: 'translateY(-22px) rotate(8deg) scale(1.12)', opacity: '0.6' }
        },
        flota: {
          '0%, 100%': { transform: 'translateY(0) rotate(-1.5deg)' },
          '50%': { transform: 'translateY(-9px) rotate(1.5deg)' }
        },
        titila: {
          '0%, 100%': { transform: 'scale(0.8)', opacity: '0.7' },
          '50%': { transform: 'scale(1.15)', opacity: '1' }
        },
        titilaFondo: {
          '0%, 100%': { opacity: '0.12', transform: 'scale(0.7) rotate(0deg)' },
          '50%': { opacity: '0.9', transform: 'scale(1) rotate(18deg)' }
        },
        carga: {
          from: { width: '4%' },
          to: { width: '100%' }
        },
        entraDer: {
          from: { opacity: '0', transform: 'translateX(32px)' },
          to: { opacity: '1', transform: 'none' }
        },
        entraIzq: {
          from: { opacity: '0', transform: 'translateX(-32px)' },
          to: { opacity: '1', transform: 'none' }
        },
        aparece: {
          from: { opacity: '0', transform: 'scale(0.85) translateY(-10px)' },
          to: { opacity: '1', transform: 'none' }
        },
        sale: {
          to: { opacity: '0', transform: 'scale(0.8) rotate(-2deg)' }
        },
        sello: {
          '0%': { opacity: '0', transform: 'scale(2.4) rotate(-20deg)' },
          '60%': { opacity: '1', transform: 'scale(0.9) rotate(-8deg)' },
          '100%': { opacity: '1', transform: 'scale(1) rotate(-8deg)' }
        },
        presionada: {
          '0%': { transform: 'scale(1)' },
          '40%': { transform: 'scale(0.95)' },
          '100%': { transform: 'scale(1)' }
        },
        estrellaPop: {
          '0%': { transform: 'scale(0.3) rotate(-30deg)' },
          '60%': { transform: 'scale(1.35) rotate(10deg)' },
          '100%': { transform: 'scale(1) rotate(0)' }
        },
        latido: {
          '0%': { transform: 'scale(1)' },
          '40%': { transform: 'scale(1.5)' },
          '100%': { transform: 'scale(1)' }
        },
        bolsa: {
          '0%': { transform: 'scale(1) rotate(0)' },
          '30%': { transform: 'scale(1.35) rotate(-12deg)' },
          '60%': { transform: 'scale(0.9) rotate(8deg)' },
          '100%': { transform: 'scale(1) rotate(0)' }
        },
        cosquillas: {
          '0%, 100%': { transform: 'rotate(0)' },
          '20%': { transform: 'rotate(-10deg) scale(1.05)' },
          '45%': { transform: 'rotate(9deg) scale(1.05)' },
          '70%': { transform: 'rotate(-5deg)' }
        },
        salto: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' }
        },
        sacude: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%': { transform: 'translateX(-6px)' },
          '40%': { transform: 'translateX(6px)' },
          '60%': { transform: 'translateX(-4px)' },
          '80%': { transform: 'translateX(4px)' }
        },
        fundido: {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'none' }
        },
        resalta: {
          '0%': { outline: '6px solid #FFB7D5', transform: 'scale(1.03)' },
          '100%': { outline: '0 solid transparent', transform: 'none' }
        },
        estalla: {
          '0%': { opacity: '1', transform: 'translate(-50%, -50%) scale(0.2) rotate(0deg)' },
          '70%': { opacity: '1' },
          '100%': { opacity: '0', transform: 'translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(1) rotate(var(--r))' }
        }
      },
      animation: {
        flota: 'flota 3.2s ease-in-out infinite',
        deriva: 'deriva 6s ease-in-out infinite',
        titila: 'titila 1.6s ease-in-out infinite',
        titilaFondo: 'titilaFondo 3.6s ease-in-out infinite',
        carga: 'carga 2.1s cubic-bezier(0.4, 0, 0.2, 1) forwards',
        corre: 'corre 2.1s cubic-bezier(0.4, 0, 0.2, 1) forwards',
        brinca: 'brinca 0.32s ease-in-out infinite',
        imprime: 'imprime 1.2s cubic-bezier(0.2, 0.8, 0.25, 1) both',
        pop: 'pop 0.75s cubic-bezier(0.34, 1.56, 0.64, 1) both',
        sube: 'sube 5s ease-in infinite',
        mece: 'mece 2.4s ease-in-out infinite',
        entraDer: 'entraDer 0.38s cubic-bezier(0.2, 0.9, 0.25, 1)',
        entraIzq: 'entraIzq 0.38s cubic-bezier(0.2, 0.9, 0.25, 1)',
        aparece: 'aparece 0.55s cubic-bezier(0.34, 1.56, 0.64, 1)',
        sale: 'sale 0.28s ease-in forwards',
        sello: 'sello 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        presionada: 'presionada 0.3s ease',
        estrellaPop: 'estrellaPop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)',
        latido: 'latido 0.45s ease',
        bolsa: 'bolsa 0.6s ease',
        cosquillas: 'cosquillas 0.7s ease',
        salto: 'salto 1.8s ease-in-out infinite',
        sacude: 'sacude 0.4s ease',
        fundido: 'fundido 0.35s cubic-bezier(0.2, 0.9, 0.25, 1)',
        resalta: 'resalta 0.9s ease-out',
        estalla: 'estalla 0.85s cubic-bezier(0.15, 0.8, 0.3, 1) forwards'
      }
    }
  }
};
