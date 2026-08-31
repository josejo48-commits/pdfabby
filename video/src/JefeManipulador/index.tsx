import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { ClosingScene } from "./ClosingScene";
import { COLORS } from "./constants";
import { Hook } from "./Hook";
import { TacticScene } from "./TacticScene";

export const JefeManipulador: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.background }}>
      <Sequence durationInFrames={150} name="Gancho">
        <Hook />
      </Sequence>

      <Sequence from={150} durationInFrames={300} name="Táctica 1">
        <TacticScene
          title="1. Mover la meta"
          body={"Cumples el objetivo y de repente\n\"eso ya no era suficiente\""}
          protectionText="Protección: pide objetivos por escrito"
        />
      </Sequence>

      <Sequence from={450} durationInFrames={300} name="Táctica 2">
        <TacticScene
          title="2. Culpa disfrazada de compromiso"
          body={"\"Pensé que tú sí eras del equipo\"\ncuando dices que no puedes quedarte"}
          protectionText="Protección: un 'no' claro no necesita justificación extensa"
        />
      </Sequence>

      <Sequence from={750} durationInFrames={300} name="Táctica 3">
        <TacticScene
          title="3. Aislamiento"
          body={"Te habla mal de tus compañeros\ny a ellos mal de ti"}
          protectionText="Protección: verifica directamente con tus colegas"
        />
      </Sequence>

      <Sequence from={1050} durationInFrames={300} name="Táctica 4">
        <TacticScene
          title="4. Refuerzo intermitente"
          body={"Un día favorito, al siguiente ignorado\nsin razón clara"}
          protectionText="Protección: documenta patrones, no solo incidentes aislados"
        />
      </Sequence>

      <Sequence from={1350} durationInFrames={450} name="Cierre">
        <ClosingScene />
      </Sequence>
    </AbsoluteFill>
  );
};
