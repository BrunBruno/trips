import type { Transit } from "../../types";
import BusSvg from "./bus";
import CarSvg from "./car";
import FerrySvg from "./ferry";
import MetroSvg from "./metro";
import PlaneSvg from "./plane";
import TaxiSvg from "./taxi";
import TrainSvg from "./train";
import TukTukSvg from "./tuktuk";

type Props = {
  t: Transit | undefined;
  c?: string;
};

export default function GetSvg({ t, c }: Props) {
  switch (t) {
    case "bus":
      return <BusSvg color={c} />;
    case "car":
      return <CarSvg color={c} />;
    case "ferry":
      return <FerrySvg color={c} />;
    case "plane":
      return <PlaneSvg color={c} />;
    case "taxi":
      return <TaxiSvg color={c} />;
    case "train":
      return <TrainSvg color={c} />;
    case "tuktuk":
      return <TukTukSvg color={c} />;
    case "metro":
      return <MetroSvg color={c} />;
  }

  return <></>;
}
