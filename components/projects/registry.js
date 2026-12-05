// Featured projects render their own bespoke page instead of the generic template.
import FusedKernels from './fused-training-kernels/Page';
import W4Serve from './w4serve/Page';
import LilSeeGround from './lilseeground/Page';
import AdaptiveMappo from './adaptive-mappo/Page';
import Horizon from './horizon/Page';
import Hrms from './hrms/Page';
import BatteryLifetime from './battery-lifetime/Page';

export const featuredPages = {
  'fused-training-kernels': FusedKernels,
  w4serve: W4Serve,
  lilseeground: LilSeeGround,
  'adaptive-mappo': AdaptiveMappo,
  horizon: Horizon,
  hrms: Hrms,
  'battery-lifetime': BatteryLifetime,
};
