/** Roda no <head>, antes da primeira pintura, para o tema claro salvo não piscar escuro. */
export const THEME_SCRIPT = `try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.remove("dark")}catch(e){}`;
