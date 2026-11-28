import { createFileRoute } from "@tanstack/react-router";
import { MenuDaCasa } from "../components/menu/MenuDaCasa";

export const Route = createFileRoute("/especialidades")({
  head: () => ({
    meta: [
      { title: "Menu da Casa · Mana House" },
      {
        name: "description",
        content:
          "Associação, protocolos, tecnologia, yoga, massagem e eventos da Mana House em Ipanema. Recovery Hour, Brisa, Maré e Oceano.",
      },
    ],
  }),
  component: MenuDaCasa,
});
