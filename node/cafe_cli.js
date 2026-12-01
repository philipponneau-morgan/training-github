import { select, multiselect } from "@clack/prompts";
import ora from "ora";
import { setTimeout } from "node:timers/promises";

const origine = await select(
    {
        message: "Provenance des grains ?", 
        options: 
        [
            {value: "Brésil"}, {value: "Vietnam"}, {value: "Ethiopie"}
        ]
    }
);

const taille = await select(
    {
        message: "Taille ? (Expresso ou long)",
        options: [
            {value: "Expresso"}, {value: "Long"}
        ]
    }
);

const aromes = await multiselect(
    {
        message: "Quels arômes souhaitez-vous prendre ?",
        options: [
            {value: "Noisette"}, {value: "Caramel"},{value: "Chocolat"}, {value: "Vanille"}, {value: "Fraise"}
        ],
        required: true,
    }
)

async function anim_coffee() {
    // 1. Démarre l'animation immédiatement
    const spinner = ora("Infusion du café en cours ☕...").start();

    // 2. Attend 3 secondes pendant que l'animation tourne
    await setTimeout(3000);

    // 3. Arrête l'animation avec une coche verte
    spinner.succeed("Votre café est prêt !");
}

await anim_coffee();