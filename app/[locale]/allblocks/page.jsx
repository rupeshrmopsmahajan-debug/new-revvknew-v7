import { BlockRenderer } from '../../../src/components/servicePages/blocks';
import { dummyBlocks } from '../../../src/components/servicePages/blocks/blockData';

export default function AllBlocks() {
  return (
    <>
      {dummyBlocks.map((block, i) => (
        <BlockRenderer key={`${block.key}-${i}`} block={block} />
      ))}
    </>
  );
}
