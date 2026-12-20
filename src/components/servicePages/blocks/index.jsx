import { Block_1 } from './Block_1';
import { Block_2 } from './Block_2';
// import { Block_3 } from './Block_3';
// import { Block_4 } from './Block_4';
// import { Block_5 } from './Block_5';
// import { Block_6 } from './Block_6';
// import { Block_7 } from './Block_7';
// import { Block_8 } from './Block_8';
// import { Block_9 } from './Block_9';
// import { Block_10 } from './Block_10';
// import { Block_11 } from './Block_11';
// import { Block_12 } from './Block_12';
// import { Block_13 } from './Block_13';
// import { Block_14 } from './Block_14';
// import { Block_15 } from './Block_15';
// import { Block_16 } from './Block_16';
// import { Block_17 } from './Block_17';

import { UnknownBlock } from './UnknownBlock';

const COMPONENTS = {
  block_1: Block_1,
  block_2: Block_2,
  // block_3: Block_3,
  // Block_4: Block_4,
  // block_5: Block_5,
  // block_6: Block_6,
  // block_7: Block_7,
  // block_8: Block_8,
  // block_9: Block_9,
  // block_10: Block_10,
  // block_11: Block_11,
  // block_12: Block_12,
  // block_13: Block_13,
  // block_14: Block_14,
  // block_15: Block_15,
  //   block_16: Block_16,
  //     block_17: Block_17,
};

export function BlockRenderer({ block }) {
  const Component = COMPONENTS[block?.key];
  if (!Component) return <UnknownBlock block={block} />;
  return <Component data={block.data ?? {}} />;
}
