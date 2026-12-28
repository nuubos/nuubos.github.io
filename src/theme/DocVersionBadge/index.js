import {useDoc} from '@docusaurus/plugin-content-docs/client';

// The nuubOS versions a guide page is about: `versions` in its front matter, required.
const labels = {
  all: ['All versions', ''],
  '1.0': ['nuubOS 1.0 only', ''],
  '1.0+1.1': ['nuubOS 1.0 and 1.1', <>What is marked <span className="v11">1.1</span> is not in 1.0.</>],
  '1.1': ['nuubOS 1.1 only', 'Now in the nightlies, not in 1.0.'],
};

export default function DocVersionBadge() {
  const {frontMatter, metadata} = useDoc();
  const label = labels[frontMatter.versions];
  if (!label) throw new Error(`${metadata.source}: set "versions" to one of: ${Object.keys(labels).join(', ')}`);
  return <p className="versions"><strong>{label[0]}</strong> {label[1]}</p>;
}
