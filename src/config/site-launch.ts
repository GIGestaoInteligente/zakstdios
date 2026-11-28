/**
 * Página temporária "Em breve / Coming Soon".
 * - true  → todas as páginas públicas mostram a tela "Em breve"
 * - false → site completo (home real) no ar — usar no dia da inauguração
 *
 * /admin, /dashboard e /auth continuam acessíveis em ambos os casos.
 * Para ver o site real enquanto está ligado: abra qualquer URL com ?preview=1
 * (fica salvo no navegador; ?preview=0 desfaz).
 */
export const COMING_SOON = false;
